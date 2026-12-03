#include "NIARRestaurantKitchen.h"
#include "NIARNPCCharacter.h"
#include "AIController.h"

ANIARRestaurantKitchen::ANIARRestaurantKitchen()
{
    PrimaryActorTick.bCanEverTick = true;
}

FGuid ANIARRestaurantKitchen::SubmitOrder(FName DishId)
{
    if (DishId.IsNone())
    {
        return FGuid();
    }

    const bool bRecipeExists = Recipes.ContainsByPredicate(
        [DishId](const FNIARKitchenRecipe& Recipe) { return Recipe.DishId == DishId; });
    if (!bRecipeExists)
    {
        return FGuid();
    }

    FNIARKitchenQueuedOrder NewOrder;
    NewOrder.OrderId = FGuid::NewGuid();
    NewOrder.DishId = DishId;
    OrderQueue.Add(NewOrder);
    OrderDishes.Add(NewOrder.OrderId, DishId);
    SetOrderStatus(NewOrder.OrderId, DishId, ENIARKitchenOrderStatus::Queued);
    return NewOrder.OrderId;
}

ENIARKitchenOrderStatus ANIARRestaurantKitchen::GetOrderStatus(FGuid OrderId) const
{
    if (const ENIARKitchenOrderStatus* Found = OrderStatuses.Find(OrderId))
    {
        return *Found;
    }
    return ENIARKitchenOrderStatus::Unknown;
}

void ANIARRestaurantKitchen::SetOrderStatus(FGuid OrderId, FName DishId, ENIARKitchenOrderStatus NewStatus)
{
    OrderStatuses.Add(OrderId, NewStatus);
    OnKitchenOrderStateChanged(OrderId, DishId, NewStatus);
}

bool ANIARRestaurantKitchen::TryBeginNextOrder()
{
    while (!ActiveOrder.IsValid() && OrderQueue.Num() > 0)
    {
        const FNIARKitchenQueuedOrder NextOrder = OrderQueue[0];
        OrderQueue.RemoveAt(0);

        const FNIARKitchenRecipe* Recipe = Recipes.FindByPredicate(
            [&NextOrder](const FNIARKitchenRecipe& Entry) { return Entry.DishId == NextOrder.DishId; });
        if (!Recipe)
        {
            SetOrderStatus(NextOrder.OrderId, NextOrder.DishId, ENIARKitchenOrderStatus::Failed);
            continue;
        }

        if (bRequireTrackedIngredients && Recipe->IngredientUnits > 0)
        {
            int32* Available = IngredientStock.Find(Recipe->IngredientId);
            if (!Available || *Available < Recipe->IngredientUnits)
            {
                SetOrderStatus(NextOrder.OrderId, NextOrder.DishId, ENIARKitchenOrderStatus::Failed);
                continue;
            }
            *Available -= Recipe->IngredientUnits;
        }

        ActiveOrder = NextOrder.OrderId;
        ActivePreparationRemaining = FMath::Max(0.1f, Recipe->PreparationSeconds);
        bUsingChef = IsValid(AssignedChef) && IsValid(ChefWorkPoint) && IsValid(AssignedChef->GetController());
        bChefMoveRequested = false;
        bChefHasArrived = !bUsingChef;
        ChefTravelTimeoutRemaining = 45.0f;
        if (bUsingChef)
        {
            if (AAIController* ChefAI = Cast<AAIController>(AssignedChef->GetController()))
            {
                ChefAI->MoveToActor(ChefWorkPoint, 100.0f);
                bChefMoveRequested = true;
                OnChefWorkStageChanged(AssignedChef, ActiveOrder, 1);
            }
            else
            {
                bUsingChef = false;
                bChefHasArrived = true;
            }
        }
        SetOrderStatus(NextOrder.OrderId, NextOrder.DishId, ENIARKitchenOrderStatus::Preparing);
        return true;
    }
    return false;
}

void ANIARRestaurantKitchen::Tick(float DeltaSeconds)
{
    Super::Tick(DeltaSeconds);

    if (!ActiveOrder.IsValid())
    {
        TryBeginNextOrder();
        return;
    }

    if (bUsingChef && !bChefHasArrived)
    {
        if (!IsValid(AssignedChef) || !IsValid(ChefWorkPoint))
        {
            const FGuid FailedOrder = ActiveOrder;
            const FName* Dish = OrderDishes.Find(FailedOrder);
            SetOrderStatus(FailedOrder, Dish ? *Dish : NAME_None, ENIARKitchenOrderStatus::Failed);
            ActiveOrder.Invalidate();
            bUsingChef = false;
            TryBeginNextOrder();
            return;
        }
        if (FVector::DistSquared2D(AssignedChef->GetActorLocation(), ChefWorkPoint->GetActorLocation()) <= FMath::Square(150.0f))
        {
            bChefHasArrived = true;
            OnChefWorkStageChanged(AssignedChef, ActiveOrder, 2);
        }
        else
        {
            ChefTravelTimeoutRemaining -= DeltaSeconds;
            if (ChefTravelTimeoutRemaining <= 0.0f)
            {
                const FGuid FailedOrder = ActiveOrder;
                const FName* Dish = OrderDishes.Find(FailedOrder);
                SetOrderStatus(FailedOrder, Dish ? *Dish : NAME_None, ENIARKitchenOrderStatus::Failed);
                ActiveOrder.Invalidate();
                bUsingChef = false;
                bChefMoveRequested = false;
                bChefHasArrived = false;
                TryBeginNextOrder();
            }
            return;
        }
    }

    ActivePreparationRemaining -= DeltaSeconds;
    if (ActivePreparationRemaining <= 0.0f)
    {
        const FGuid FinishedOrder = ActiveOrder;
        const FName* DishId = OrderDishes.Find(FinishedOrder);
        const FName FinishedDish = DishId ? *DishId : NAME_None;
        ActiveOrder.Invalidate();
        ActivePreparationRemaining = 0.0f;
        SetOrderStatus(FinishedOrder, FinishedDish, ENIARKitchenOrderStatus::Ready);
        if (bUsingChef && IsValid(AssignedChef))
        {
            OnChefWorkStageChanged(AssignedChef, FinishedOrder, 3);
        }
        bUsingChef = false;
        bChefMoveRequested = false;
        bChefHasArrived = false;
        TryBeginNextOrder();
    }
}

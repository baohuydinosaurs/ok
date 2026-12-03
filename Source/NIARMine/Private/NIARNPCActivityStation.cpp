#include "NIARNPCActivityStation.h"
#include "NIARNPCCharacter.h"
#include "NIARNPCNeedsComponent.h"
#include "NIARNPCNavigationComponent.h"
#include "NIARRestaurantKitchen.h"
#include "AIController.h"
#include "Components/SceneComponent.h"

ANIARNPCActivityStation::ANIARNPCActivityStation()
{
    PrimaryActorTick.bCanEverTick = true;
    SceneRoot = CreateDefaultSubobject<USceneComponent>(TEXT("SceneRoot"));
    SetRootComponent(SceneRoot);
}

bool ANIARNPCActivityStation::CanServe(FName RequestedTag) const
{
    if (DestinationTag != RequestedTag || StockCount == 0)
    {
        return false;
    }
    if (StockCount < 0)
    {
        return true;
    }
    const int32 ReservedUses = WaitingNPCs.Num() + (ActiveNPC.IsValid() ? 1 : 0);
    return StockCount > ReservedUses;
}

bool ANIARNPCActivityStation::TryServeNPC(ANIARNPCCharacter* NPC)
{
    if (!IsValid(NPC))
    {
        return false;
    }
    if (ActiveNPC.Get() == NPC)
    {
        return true;
    }
    if (!CanServe(DestinationTag))
    {
        return false;
    }
    for (const TWeakObjectPtr<ANIARNPCCharacter>& Waiting : WaitingNPCs)
    {
        if (Waiting.Get() == NPC)
        {
            return true;
        }
    }
    WaitingNPCs.Add(NPC);
    UpdateQueuePositions();
    return true;
}

void ANIARNPCActivityStation::MoveNPCToQueueSlot(ANIARNPCCharacter* NPC, int32 SlotIndex)
{
    if (!IsValid(NPC))
    {
        return;
    }
    if (AAIController* AI = Cast<AAIController>(NPC->GetController()))
    {
        FVector QueueLocation;
        if (WaitingSeatPoints.IsValidIndex(SlotIndex) && IsValid(WaitingSeatPoints[SlotIndex]))
        {
            QueueLocation = WaitingSeatPoints[SlotIndex]->GetActorLocation();
        }
        else
        {
            const int32 OverflowIndex = FMath::Max(0, SlotIndex - WaitingSeatPoints.Num());
            QueueLocation = GetActorLocation()
                - GetActorForwardVector() * QueueSpacing * static_cast<float>(OverflowIndex + 1);
        }

        RemoveFromSeatedList(NPC, false);
        AI->MoveToLocation(QueueLocation, 35.0f, true, true, true, false, nullptr, true);
    }
}

void ANIARNPCActivityStation::UpdateQueuePositions()
{
    for (int32 Index = WaitingNPCs.Num() - 1; Index >= 0; --Index)
    {
        if (!WaitingNPCs[Index].IsValid())
        {
            WaitingNPCs.RemoveAt(Index);
        }
    }
    for (int32 Index = 0; Index < WaitingNPCs.Num(); ++Index)
    {
        ANIARNPCCharacter* NPC = WaitingNPCs[Index].Get();
        if (!IsValid(NPC))
        {
            continue;
        }
        const TWeakObjectPtr<ANIARNPCCharacter> Key(NPC);
        const int32* ExistingSeat = SeatedSeatAssignments.Find(Key);
        if (ExistingSeat && *ExistingSeat == Index)
        {
            continue;
        }
        MoveNPCToQueueSlot(NPC, Index);
    }
}

void ANIARNPCActivityStation::RemoveFromSeatedList(ANIARNPCCharacter* NPC, bool bNotifyCalled)
{
    if (!IsValid(NPC))
    {
        return;
    }
    const int32 RemovedIndex = SeatedNPCs.IndexOfByPredicate(
        [NPC](const TWeakObjectPtr<ANIARNPCCharacter>& Entry) { return Entry.Get() == NPC; });
    if (RemovedIndex != INDEX_NONE)
    {
        const int32* SeatIndex = SeatedSeatAssignments.Find(TWeakObjectPtr<ANIARNPCCharacter>(NPC));
        const int32 PreviousSeatIndex = SeatIndex ? *SeatIndex : INDEX_NONE;
        SeatedNPCs.RemoveAt(RemovedIndex);
        SeatedSeatAssignments.Remove(TWeakObjectPtr<ANIARNPCCharacter>(NPC));
        NPC->OnWaitingRoomSeatStateChanged(false, PreviousSeatIndex);
        if (bNotifyCalled)
        {
            OnNPCCalledToService(NPC);
        }
    }
}

void ANIARNPCActivityStation::UpdateSeatedWaitingNPCs()
{
    for (int32 Index = SeatedNPCs.Num() - 1; Index >= 0; --Index)
    {
        if (!SeatedNPCs[Index].IsValid())
        {
            SeatedNPCs.RemoveAt(Index);
        }
    }

    for (int32 Index = 0; Index < WaitingNPCs.Num(); ++Index)
    {
        if (!WaitingSeatPoints.IsValidIndex(Index) || !IsValid(WaitingSeatPoints[Index]))
        {
            continue;
        }

        ANIARNPCCharacter* NPC = WaitingNPCs[Index].Get();
        const bool bAlreadySeated = SeatedNPCs.ContainsByPredicate(
            [NPC](const TWeakObjectPtr<ANIARNPCCharacter>& Entry) { return Entry.Get() == NPC; });
        if (!IsValid(NPC) || bAlreadySeated)
        {
            continue;
        }

        const FVector SeatLocation = WaitingSeatPoints[Index]->GetActorLocation();
        if (FVector::DistSquared2D(NPC->GetActorLocation(), SeatLocation) <= FMath::Square(65.0f))
        {
            if (AAIController* AI = Cast<AAIController>(NPC->GetController()))
            {
                AI->StopMovement();
            }
            NPC->SetActorRotation(WaitingSeatPoints[Index]->GetActorRotation());
            SeatedNPCs.Add(NPC);
            SeatedSeatAssignments.Add(TWeakObjectPtr<ANIARNPCCharacter>(NPC), Index);
            NPC->OnWaitingRoomSeatStateChanged(true, Index);
            OnNPCSeated(NPC, Index);
        }
    }
}

AActor* ANIARNPCActivityStation::GetActiveCustomerSeatPoint() const
{
    ANIARNPCCharacter* Customer = ActiveNPC.Get();
    if (!IsValid(Customer))
    {
        return nullptr;
    }
    const int32* SeatIndex = SeatedSeatAssignments.Find(TWeakObjectPtr<ANIARNPCCharacter>(Customer));
    if (SeatIndex && WaitingSeatPoints.IsValidIndex(*SeatIndex) && IsValid(WaitingSeatPoints[*SeatIndex]))
    {
        return WaitingSeatPoints[*SeatIndex].Get();
    }
    return nullptr;
}

void ANIARNPCActivityStation::ReleaseActiveCustomerSeat()
{
    ANIARNPCCharacter* Customer = ActiveNPC.Get();
    if (!IsValid(Customer))
    {
        return;
    }
    const TWeakObjectPtr<ANIARNPCCharacter> Key(Customer);
    const int32* SeatIndex = SeatedSeatAssignments.Find(Key);
    if (SeatIndex)
    {
        Customer->OnWaitingRoomSeatStateChanged(false, *SeatIndex);
    }
    SeatedSeatAssignments.Remove(Key);
    SeatedNPCs.RemoveAll([Customer](const TWeakObjectPtr<ANIARNPCCharacter>& Entry)
    {
        return Entry.Get() == Customer;
    });
}

void ANIARNPCActivityStation::SetWaiterStage(ENIARWaiterStage NewStage)
{
    if (WaiterStage == NewStage) return;
    WaiterStage = NewStage;
    OnRestaurantWaiterStageChanged(AssignedWaiter, ActiveNPC.Get(), static_cast<uint8>(WaiterStage));
}

bool ANIARNPCActivityStation::SelectActiveMenuItem()
{
    ActiveDishId = NAME_None;
    ActiveMenuItem = FNIARRestaurantMenuItem();
    if (MenuItems.Num() == 0) return true;
    const FName RequestedDish = ChooseRestaurantDish(ActiveNPC.Get());
    const FNIARRestaurantMenuItem* Selected = MenuItems.FindByPredicate(
        [RequestedDish](const FNIARRestaurantMenuItem& Item) { return Item.DishId == RequestedDish; });
    if (!Selected) Selected = &MenuItems[0];
    if (Selected->DishId.IsNone()) return false;
    ActiveMenuItem = *Selected;
    ActiveDishId = Selected->DishId;
    return true;
}

void ANIARNPCActivityStation::StartWaiterWorkflow()
{
    if (!bEnableWaiterDelivery || !IsValid(AssignedWaiter) || !IsValid(KitchenPoint) || !GetActiveCustomerSeatPoint())
    {
        SetWaiterStage(ENIARWaiterStage::Disabled);
        return;
    }
    SetWaiterStage(ENIARWaiterStage::MoveToCustomer);
    WaiterStageSecondsRemaining = 0.0f;
    bKitchenOrderSubmitted = false;
    bActiveOrderSucceeded = true;
    ActiveKitchenOrderId.Invalidate();
    ActiveDishId = NAME_None;
    bWaiterMoveRequested = false;
    bServiceInProgress = true;
}

void ANIARNPCActivityStation::TickWaiterWorkflow(float DeltaSeconds)
{
    if (!IsValid(ActiveNPC.Get()))
    {
        return;
    }
    if (!IsValid(AssignedWaiter) || !IsValid(KitchenPoint))
    {
        SetWaiterStage(ENIARWaiterStage::Disabled);
        ReleaseActiveCustomerSeat();
        MoveActiveNPCToServicePoint();
        return;
    }
    AAIController* WaiterAI = Cast<AAIController>(AssignedWaiter->GetController());
    if (!WaiterAI)
    {
        SetWaiterStage(ENIARWaiterStage::Disabled);
        ReleaseActiveCustomerSeat();
        MoveActiveNPCToServicePoint();
        return;
    }

    AActor* SeatPoint = GetActiveCustomerSeatPoint();
    const FVector CustomerLocation = SeatPoint ? SeatPoint->GetActorLocation() : ActiveNPC->GetActorLocation();
    const FVector KitchenLocation = KitchenPoint->GetActorLocation();

    switch (WaiterStage)
    {
    case ENIARWaiterStage::MoveToCustomer:
        if (!bWaiterMoveRequested)
        {
            WaiterAI->MoveToLocation(CustomerLocation, 90.0f, true, true, true, false, nullptr, true);
            bWaiterMoveRequested = true;
        }
        if (FVector::DistSquared2D(AssignedWaiter->GetActorLocation(), CustomerLocation) <= FMath::Square(110.0f))
        {
            SetWaiterStage(ENIARWaiterStage::TakeOrder);
            WaiterStageSecondsRemaining = FMath::Max(0.1f, OrderTakingSeconds);
            bWaiterMoveRequested = false;
        }
        break;

    case ENIARWaiterStage::TakeOrder:
        WaiterStageSecondsRemaining -= DeltaSeconds;
        if (WaiterStageSecondsRemaining <= 0.0f)
        {
            if (!SelectActiveMenuItem()) bActiveOrderSucceeded = false;
            SetWaiterStage(ENIARWaiterStage::MoveToKitchen);
            bWaiterMoveRequested = false;
        }
        break;

    case ENIARWaiterStage::MoveToKitchen:
        if (!bWaiterMoveRequested)
        {
            WaiterAI->MoveToLocation(KitchenLocation, 90.0f, true, true, true, false, nullptr, true);
            bWaiterMoveRequested = true;
        }
        if (FVector::DistSquared2D(AssignedWaiter->GetActorLocation(), KitchenLocation) <= FMath::Square(110.0f))
        {
            if (!ActiveDishId.IsNone())
            {
                if (IsValid(KitchenSystem))
                {
                    ActiveKitchenOrderId = KitchenSystem->SubmitOrder(ActiveDishId);
                    bKitchenOrderSubmitted = ActiveKitchenOrderId.IsValid();
                    if (!bKitchenOrderSubmitted) bActiveOrderSucceeded = false;
                }
                else
                {
                    bActiveOrderSucceeded = false;
                }
            }
            SetWaiterStage(ENIARWaiterStage::PrepareFood);
            WaiterStageSecondsRemaining = FMath::Max(0.1f, FoodPreparationSeconds);
            bWaiterMoveRequested = false;
        }
        break;

    case ENIARWaiterStage::PrepareFood:
        if (bKitchenOrderSubmitted && IsValid(KitchenSystem))
        {
            const ENIARKitchenOrderStatus Status = KitchenSystem->GetOrderStatus(ActiveKitchenOrderId);
            if (Status == ENIARKitchenOrderStatus::Ready || Status == ENIARKitchenOrderStatus::Failed || Status == ENIARKitchenOrderStatus::Unknown)
            {
                bActiveOrderSucceeded = Status == ENIARKitchenOrderStatus::Ready;
                SetWaiterStage(ENIARWaiterStage::ReturnToCustomer);
                bWaiterMoveRequested = false;
            }
        }
        else if (ActiveDishId.IsNone())
        {
            WaiterStageSecondsRemaining -= DeltaSeconds;
            if (WaiterStageSecondsRemaining <= 0.0f)
            {
                SetWaiterStage(ENIARWaiterStage::ReturnToCustomer);
                bWaiterMoveRequested = false;
            }
        }
        else
        {
            bActiveOrderSucceeded = false;
            SetWaiterStage(ENIARWaiterStage::ReturnToCustomer);
            bWaiterMoveRequested = false;
        }
        break;

    case ENIARWaiterStage::ReturnToCustomer:
        if (!bWaiterMoveRequested)
        {
            WaiterAI->MoveToLocation(CustomerLocation, 90.0f, true, true, true, false, nullptr, true);
            bWaiterMoveRequested = true;
        }
        if (FVector::DistSquared2D(AssignedWaiter->GetActorLocation(), CustomerLocation) <= FMath::Square(110.0f))
        {
            SetWaiterStage(ENIARWaiterStage::DeliverFood);
            WaiterStageSecondsRemaining = FMath::Max(0.1f, FoodDeliverySeconds);
            bWaiterMoveRequested = false;
        }
        break;

    case ENIARWaiterStage::DeliverFood:
        WaiterStageSecondsRemaining -= DeltaSeconds;
        if (WaiterStageSecondsRemaining <= 0.0f)
        {
            CompleteRestaurantDelivery();
        }
        break;

    default:
        break;
    }
}

void ANIARNPCActivityStation::CompleteRestaurantDelivery()
{
    SetWaiterStage(ENIARWaiterStage::Disabled);
    CompleteActiveService();
}

void ANIARNPCActivityStation::MoveActiveNPCToServicePoint()
{
    ANIARNPCCharacter* NPC = ActiveNPC.Get();
    if (!IsValid(NPC))
    {
        return;
    }
    if (FVector::DistSquared2D(NPC->GetActorLocation(), GetActorLocation()) <= FMath::Square(100.0f))
    {
        bActiveMovingToService = false;
        return;
    }
    if (AAIController* AI = Cast<AAIController>(NPC->GetController()))
    {
        AI->MoveToLocation(GetActorLocation(), 75.0f, true, true, true, false, nullptr, true);
        bActiveMovingToService = true;
    }
}

void ANIARNPCActivityStation::Tick(float DeltaSeconds)
{
    Super::Tick(DeltaSeconds);
    UpdateSeatedWaitingNPCs();

    if (!ActiveNPC.IsValid())
    {
        bServiceInProgress = false;
        bActiveMovingToService = false;
        while (WaitingNPCs.Num() > 0 && !ActiveNPC.IsValid())
        {
            TWeakObjectPtr<ANIARNPCCharacter> Next = WaitingNPCs[0];
            if (bEnableWaiterDelivery && WaitingSeatPoints.Num() > 0 && !SeatedNPCs.ContainsByPredicate([Next](const TWeakObjectPtr<ANIARNPCCharacter>& Entry) { return Entry.Get() == Next.Get(); }))
            {
                break;
            }
            WaitingNPCs.RemoveAt(0);
            if (Next.IsValid() && (StockCount < 0 || StockCount > 0))
            {
                ActiveNPC = Next;
                if (bEnableWaiterDelivery)
                {
                    StartWaiterWorkflow();
                    if (WaiterStage == ENIARWaiterStage::Disabled)
                    {
                        RemoveFromSeatedList(Next.Get(), true);
                        MoveActiveNPCToServicePoint();
                    }
                }
                else
                {
                    RemoveFromSeatedList(Next.Get(), true);
                    MoveActiveNPCToServicePoint();
                }
                UpdateQueuePositions();
            }
        }
    }

    ANIARNPCCharacter* NPC = ActiveNPC.Get();
    if (!IsValid(NPC))
    {
        return;
    }
    if (bEnableWaiterDelivery && WaiterStage != ENIARWaiterStage::Disabled)
    {
        TickWaiterWorkflow(DeltaSeconds);
        return;
    }
    if (StockCount == 0)
    {
        ActiveNPC.Reset();
        bServiceInProgress = false;
        bActiveMovingToService = false;
        UpdateQueuePositions();
        return;
    }

    if (!bServiceInProgress)
    {
        if (FVector::DistSquared2D(NPC->GetActorLocation(), GetActorLocation()) > FMath::Square(110.0f))
        {
            if (!bActiveMovingToService)
            {
                MoveActiveNPCToServicePoint();
            }
            return;
        }
        bActiveMovingToService = false;
        bServiceInProgress = true;
        ServiceSecondsRemaining = FMath::Max(0.1f, ServiceDurationSeconds);
    }

    ServiceSecondsRemaining -= DeltaSeconds;
    if (ServiceSecondsRemaining <= 0.0f)
    {
        CompleteActiveService();
    }
}

void ANIARNPCActivityStation::CompleteActiveService()
{
    ANIARNPCCharacter* NPC = ActiveNPC.Get();
    if (bEnableWaiterDelivery && IsValid(NPC))
    {
        ReleaseActiveCustomerSeat();
    }
    ActiveNPC.Reset();
    ServiceSecondsRemaining = 0.0f;
    bServiceInProgress = false;
    bActiveMovingToService = false;

    if (IsValid(NPC))
    {
        UNIARNPCNeedsComponent* Needs = NPC->GetNeedsComponent();
        if (Needs && StockCount != 0 && bActiveOrderSucceeded)
        {
            if (StockCount > 0) --StockCount;
            const bool bHasMenuOrder = bEnableWaiterDelivery && !ActiveDishId.IsNone();
            Needs->ApplyNeedRecovery(
                bHasMenuOrder ? ActiveMenuItem.HungerRecovery : HungerRecovery,
                (bHasMenuOrder ? ActiveMenuItem.ThirstRecovery : ThirstRecovery) - ThirstCost,
                (bHasMenuOrder ? ActiveMenuItem.EnergyRecovery : EnergyRecovery) - EnergyCost,
                bHasMenuOrder ? ActiveMenuItem.SocialRecovery : SocialRecovery,
                bHasMenuOrder ? ActiveMenuItem.HygieneRecovery : HygieneRecovery);
            if (UNIARNPCNavigationComponent* Navigation = NPC->GetNavigationComponent())
            {
                Navigation->NotifyStationServiceCompleted(this);
            }
        }
    }
    UpdateQueuePositions();
}

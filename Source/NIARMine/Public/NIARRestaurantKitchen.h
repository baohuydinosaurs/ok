#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "NIARRestaurantKitchen.generated.h"

class ANIARNPCCharacter;

UENUM(BlueprintType)
enum class ENIARKitchenOrderStatus : uint8
{
    Unknown,
    Queued,
    Preparing,
    Ready,
    Failed
};

USTRUCT(BlueprintType)
struct FNIARKitchenRecipe
{
    GENERATED_BODY()

    UPROPERTY(EditAnywhere, BlueprintReadOnly)
    FName DishId = NAME_None;

    UPROPERTY(EditAnywhere, BlueprintReadOnly)
    FName IngredientId = NAME_None;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, meta=(ClampMin="0"))
    int32 IngredientUnits = 0;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, meta=(ClampMin="0.1"))
    float PreparationSeconds = 12.0f;
};

USTRUCT()
struct FNIARKitchenQueuedOrder
{
    GENERATED_BODY()

    FGuid OrderId;
    FName DishId = NAME_None;
};

/** One-line kitchen queue with optional tracked ingredient inventory. */
UCLASS()
class NIARMINE_API ANIARRestaurantKitchen : public AActor
{
    GENERATED_BODY()

public:
    ANIARRestaurantKitchen();
    virtual void Tick(float DeltaSeconds) override;

    UFUNCTION(BlueprintCallable, Category="NIAR|Restaurant|Kitchen")
    FGuid SubmitOrder(FName DishId);

    UFUNCTION(BlueprintPure, Category="NIAR|Restaurant|Kitchen")
    ENIARKitchenOrderStatus GetOrderStatus(FGuid OrderId) const;

    UFUNCTION(BlueprintPure, Category="NIAR|Restaurant|Kitchen")
    int32 GetQueuedOrderCount() const { return OrderQueue.Num() + (ActiveOrder.IsValid() ? 1 : 0); }

    UFUNCTION(BlueprintImplementableEvent, Category="NIAR|Restaurant|Kitchen")
    void OnKitchenOrderStateChanged(FGuid OrderId, FName DishId, ENIARKitchenOrderStatus NewStatus);

    UFUNCTION(BlueprintImplementableEvent, Category="NIAR|Restaurant|Kitchen")
    void OnChefWorkStageChanged(ANIARNPCCharacter* Chef, FGuid OrderId, uint8 Stage);

protected:
    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Restaurant|Kitchen")
    TArray<FNIARKitchenRecipe> Recipes;

    UPROPERTY(EditInstanceOnly, BlueprintReadOnly, Category="NIAR|Restaurant|Kitchen|Chef")
    TObjectPtr<ANIARNPCCharacter> AssignedChef;

    UPROPERTY(EditInstanceOnly, BlueprintReadOnly, Category="NIAR|Restaurant|Kitchen|Chef")
    TObjectPtr<AActor> ChefWorkPoint;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Restaurant|Kitchen")
    bool bRequireTrackedIngredients = false;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Restaurant|Kitchen", meta=(EditCondition="bRequireTrackedIngredients"))
    TMap<FName, int32> IngredientStock;

private:
    void SetOrderStatus(FGuid OrderId, FName DishId, ENIARKitchenOrderStatus NewStatus);
    bool TryBeginNextOrder();

    UPROPERTY()
    TArray<FNIARKitchenQueuedOrder> OrderQueue;

    UPROPERTY()
    TMap<FGuid, ENIARKitchenOrderStatus> OrderStatuses;

    UPROPERTY()
    TMap<FGuid, FName> OrderDishes;

    FGuid ActiveOrder;
    float ActivePreparationRemaining = 0.0f;
    bool bChefMoveRequested = false;
    bool bChefHasArrived = false;
    bool bUsingChef = false;
    float ChefTravelTimeoutRemaining = 45.0f;
    void UpdateChefWork(float DeltaSeconds);
};

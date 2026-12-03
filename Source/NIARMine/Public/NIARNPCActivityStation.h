#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "NIARNPCActivityStation.generated.h"

class ANIARNPCCharacter;
class ANIARRestaurantKitchen;

USTRUCT(BlueprintType)
struct FNIARRestaurantMenuItem
{
    GENERATED_BODY()

    UPROPERTY(EditAnywhere, BlueprintReadOnly)
    FName DishId = NAME_None;

    UPROPERTY(EditAnywhere, BlueprintReadOnly)
    FText DisplayName;

    UPROPERTY(EditAnywhere, BlueprintReadOnly)
    float HungerRecovery = 35.0f;

    UPROPERTY(EditAnywhere, BlueprintReadOnly)
    float ThirstRecovery = 0.0f;

    UPROPERTY(EditAnywhere, BlueprintReadOnly)
    float EnergyRecovery = 0.0f;

    UPROPERTY(EditAnywhere, BlueprintReadOnly)
    float SocialRecovery = 0.0f;

    UPROPERTY(EditAnywhere, BlueprintReadOnly)
    float HygieneRecovery = 0.0f;
};
class ANIARRestaurantKitchen;

USTRUCT(BlueprintType)
struct FNIARRestaurantMenuItem
{
    GENERATED_BODY()

    UPROPERTY(EditAnywhere, BlueprintReadOnly)
    FName DishId = NAME_None;

    UPROPERTY(EditAnywhere, BlueprintReadOnly)
    FText DisplayName;

    UPROPERTY(EditAnywhere, BlueprintReadOnly)
    float HungerRecovery = 35.0f;

    UPROPERTY(EditAnywhere, BlueprintReadOnly)
    float ThirstRecovery = 0.0f;

    UPROPERTY(EditAnywhere, BlueprintReadOnly)
    float EnergyRecovery = 0.0f;

    UPROPERTY(EditAnywhere, BlueprintReadOnly)
    float SocialRecovery = 0.0f;

    UPROPERTY(EditAnywhere, BlueprintReadOnly)
    float HygieneRecovery = 0.0f;
};

enum class ENIARWaiterStage : uint8 { Disabled, MoveToCustomer, TakeOrder, MoveToKitchen, PrepareFood, ReturnToCustomer, DeliverFood };

/**
 * A logical NPC service point. Attach a visual mesh in a Blueprint child if desired.
 * StockCount < 0 means unlimited service; zero means unavailable.
 */
UCLASS()
class NIARMINE_API ANIARNPCActivityStation : public AActor
{
    GENERATED_BODY()

public:
    ANIARNPCActivityStation();
    virtual void Tick(float DeltaSeconds) override;

    UFUNCTION(BlueprintPure, Category="NIAR|NPC|Station")
    bool CanServe(FName RequestedTag) const;

    UFUNCTION(BlueprintCallable, Category="NIAR|NPC|Station")
    bool TryServeNPC(ANIARNPCCharacter* NPC);

    UFUNCTION(BlueprintPure, Category="NIAR|NPC|Station")
    int32 GetWaitingCount() const { return WaitingNPCs.Num() + (ActiveNPC.IsValid() ? 1 : 0); }

    UFUNCTION(BlueprintPure, Category="NIAR|NPC|Station")
    int32 GetRemainingStock() const { return StockCount; }

protected:
    /** Place seat-marker actors inside the waiting room. Array order defines FIFO seat order. */
    UPROPERTY(EditInstanceOnly, BlueprintReadOnly, Category="NIAR|NPC|Station|Waiting Room")
    TArray<TObjectPtr<AActor>> WaitingSeatPoints;

    UFUNCTION(BlueprintImplementableEvent, Category="NIAR|NPC|Station|Waiting Room")
    void OnNPCSeated(ANIARNPCCharacter* NPC, int32 SeatIndex);

    UFUNCTION(BlueprintImplementableEvent, Category="NIAR|NPC|Station|Waiting Room")
    void OnNPCCalledToService(ANIARNPCCharacter* NPC);

    UFUNCTION(BlueprintImplementableEvent, Category="NIAR|NPC|Restaurant")
    void OnRestaurantWaiterStageChanged(ANIARNPCCharacter* Waiter, ANIARNPCCharacter* Customer, uint8 Stage);

    UFUNCTION(BlueprintImplementableEvent, Category="NIAR|NPC|Restaurant")
    FName ChooseRestaurantDish(ANIARNPCCharacter* Customer);

    UFUNCTION(BlueprintImplementableEvent, Category="NIAR|NPC|Restaurant")
    FName ChooseRestaurantDish(ANIARNPCCharacter* Customer);

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|NPC|Station")
    TObjectPtr<USceneComponent> SceneRoot;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|NPC|Station")
    FName DestinationTag = TEXT("NIAR_Drinking");

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|NPC|Station", meta=(ClampMin="0.1"))
    float ServiceDurationSeconds = 4.0f;

    UPROPERTY(EditInstanceOnly, BlueprintReadOnly, Category="NIAR|NPC|Restaurant")
    bool bEnableWaiterDelivery = false;

    UPROPERTY(EditInstanceOnly, BlueprintReadOnly, Category="NIAR|NPC|Restaurant")
    TObjectPtr<ANIARNPCCharacter> AssignedWaiter;

    UPROPERTY(EditInstanceOnly, BlueprintReadOnly, Category="NIAR|NPC|Restaurant")
    TObjectPtr<AActor> KitchenPoint;

    UPROPERTY(EditInstanceOnly, BlueprintReadOnly, Category="NIAR|NPC|Restaurant")
    TObjectPtr<ANIARRestaurantKitchen> KitchenSystem;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|NPC|Restaurant")
    TArray<FNIARRestaurantMenuItem> MenuItems;

    UPROPERTY(EditInstanceOnly, BlueprintReadOnly, Category="NIAR|NPC|Restaurant")
    TObjectPtr<ANIARRestaurantKitchen> KitchenSystem;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|NPC|Restaurant")
    TArray<FNIARRestaurantMenuItem> MenuItems;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|NPC|Restaurant", meta=(ClampMin="0.1"))
    float OrderTakingSeconds = 3.0f;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|NPC|Restaurant", meta=(ClampMin="0.1"))
    float FoodPreparationSeconds = 12.0f;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|NPC|Restaurant", meta=(ClampMin="0.1"))
    float FoodDeliverySeconds = 2.0f;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|NPC|Station", meta=(ClampMin="50.0"))
    float QueueSpacing = 110.0f;

    /** Negative value means unlimited stock. */
    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|NPC|Station", meta=(ClampMin="-1"))
    int32 StockCount = 20;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|NPC|Station")
    float HungerRecovery = 0.0f;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|NPC|Station")
    float ThirstRecovery = 55.0f;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|NPC|Station")
    float EnergyRecovery = 0.0f;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|NPC|Station")
    float SocialRecovery = 0.0f;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|NPC|Station")
    float HygieneRecovery = 0.0f;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|NPC|Station")
    float EnergyCost = 0.0f;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|NPC|Station")
    float ThirstCost = 0.0f;

private:
    void CompleteActiveService();
    void UpdateQueuePositions();
    void UpdateSeatedWaitingNPCs();
    void RemoveFromSeatedList(ANIARNPCCharacter* NPC, bool bNotifyCalled);
    void MoveNPCToQueueSlot(ANIARNPCCharacter* NPC, int32 SlotIndex);
    void MoveActiveNPCToServicePoint();
    void StartWaiterWorkflow();
    void SetWaiterStage(ENIARWaiterStage NewStage);
    void TickWaiterWorkflow(float DeltaSeconds);
    void ReleaseActiveCustomerSeat();
    AActor* GetActiveCustomerSeatPoint() const;
    void CompleteRestaurantDelivery();
    bool SelectActiveMenuItem();
    bool SelectActiveMenuItem();
    bool bActiveMovingToService = false;
    bool bServiceInProgress = false;
    ENIARWaiterStage WaiterStage = ENIARWaiterStage::Disabled;
    float WaiterStageSecondsRemaining = 0.0f;
    bool bWaiterMoveRequested = false;
    bool bKitchenOrderSubmitted = false;
    bool bActiveOrderSucceeded = true;
    FGuid ActiveKitchenOrderId;
    FName ActiveDishId = NAME_None;
    FNIARRestaurantMenuItem ActiveMenuItem;
    bool bKitchenOrderSubmitted = false;
    bool bActiveOrderSucceeded = true;
    FGuid ActiveKitchenOrderId;
    FName ActiveDishId = NAME_None;
    FNIARRestaurantMenuItem ActiveMenuItem;
    TArray<TWeakObjectPtr<ANIARNPCCharacter>> WaitingNPCs;
    TArray<TWeakObjectPtr<ANIARNPCCharacter>> SeatedNPCs;
    TMap<TWeakObjectPtr<ANIARNPCCharacter>, int32> SeatedSeatAssignments;
    TWeakObjectPtr<ANIARNPCCharacter> ActiveNPC;
    float ServiceSecondsRemaining = 0.0f;
};

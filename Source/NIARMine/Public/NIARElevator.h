#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "NIARFloorDefinition.h"
#include "NIARElevator.generated.h"

UENUM(BlueprintType)
enum class ENIARElevatorState : uint8
{
    Idle,
    DoorsOpening,
    DoorsOpen,
    DoorsClosing,
    Moving,
    AccessDenied
};

DECLARE_DYNAMIC_MULTICAST_DELEGATE_TwoParams(FNIARElevatorFloorEvent, int32, PreviousFloor, int32, NewFloor);
DECLARE_DYNAMIC_MULTICAST_DELEGATE_OneParam(FNIARElevatorStateEvent, ENIARElevatorState, NewState);

/** Logic-only elevator controller. Assign production cabin/door visuals in a Blueprint child. */
UCLASS()
class NIARMINE_API ANIARElevator : public AActor
{
    GENERATED_BODY()

public:
    ANIARElevator();

    virtual void Tick(float DeltaSeconds) override;

    UPROPERTY(BlueprintAssignable, Category="NIAR|Elevator|Events")
    FNIARElevatorFloorEvent OnFloorArrived;

    UPROPERTY(BlueprintAssignable, Category="NIAR|Elevator|Events")
    FNIARElevatorStateEvent OnStateChanged;

    UFUNCTION(BlueprintCallable, Category="NIAR|Elevator")
    bool RequestFloor(int32 FloorNumber, AActor* Requester);

    UFUNCTION(BlueprintPure, Category="NIAR|Elevator")
    int32 GetCurrentFloor() const { return CurrentFloor; }

    UFUNCTION(BlueprintPure, Category="NIAR|Elevator")
    int32 GetTargetFloor() const { return TargetFloor; }

    UFUNCTION(BlueprintPure, Category="NIAR|Elevator")
    ENIARElevatorState GetElevatorState() const { return State; }

    UFUNCTION(BlueprintPure, Category="NIAR|Elevator")
    FText GetStatusText() const;

protected:
    virtual void BeginPlay() override;

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|Elevator")
    TObjectPtr<USceneComponent> CabinRoot;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Elevator")
    TArray<TObjectPtr<UNIARFloorDefinition>> ServedFloors;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Elevator", meta=(ClampMin="1.0"))
    float TravelSpeed = 420.0f;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Elevator", meta=(ClampMin="0.1"))
    float DoorTransitionSeconds = 0.8f;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Elevator", meta=(ClampMin="0.1"))
    float DoorDwellSeconds = 3.0f;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Elevator", meta=(ClampMin="0.1"))
    float FloorArrivalTolerance = 3.0f;

private:
    const UNIARFloorDefinition* FindFloor(int32 FloorNumber) const;
    void SetState(ENIARElevatorState NewState);
    void StartDoorOpening();
    void StartDoorClosing();

    int32 CurrentFloor = 0;
    int32 TargetFloor = 0;
    float StateTimeRemaining = 0.0f;
    ENIARElevatorState State = ENIARElevatorState::Idle;
};

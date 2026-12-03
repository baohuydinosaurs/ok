#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "NIARTrafficSignal.h"
#include "NIARPedestrianSignal.h"
#include "NIARIntersectionController.generated.h"

UENUM(BlueprintType)
enum class ENIARIntersectionPhase : uint8
{
    ApproachA_Green,
    ApproachA_Amber,
    AllRedToB,
    ApproachB_Green,
    ApproachB_Amber,
    AllRedToA,
    PedestrianWalk,
    PedestrianFlashingClearance,
    PedestrianClearance
};

/** Deterministic two-approach signal controller with queued pedestrian crossing requests. */
UCLASS(Blueprintable)
class NIARMINE_API ANIARIntersectionController : public AActor
{
    GENERATED_BODY()

public:
    ANIARIntersectionController();

    virtual void Tick(float DeltaSeconds) override;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Traffic|Intersection")
    TArray<TObjectPtr<ANIARTrafficSignal>> ApproachASignals;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Traffic|Intersection")
    TArray<TObjectPtr<ANIARTrafficSignal>> ApproachBSignals;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Traffic|Intersection")
    TArray<TObjectPtr<ANIARPedestrianSignal>> PedestrianSignals;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Traffic|Intersection|Timing", meta=(ClampMin="5.0"))
    float GreenDuration = 24.f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Traffic|Intersection|Timing", meta=(ClampMin="2.0"))
    float AmberDuration = 4.f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Traffic|Intersection|Timing", meta=(ClampMin="1.0"))
    float AllRedDuration = 2.f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Traffic|Intersection|Timing", meta=(ClampMin="5.0"))
    float PedestrianWalkDuration = 10.f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Traffic|Intersection|Timing", meta=(ClampMin="1.0"))
    float PedestrianFlashingDuration = 3.f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Traffic|Intersection|Timing", meta=(ClampMin="1.0"))
    float PedestrianClearanceDuration = 2.f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Traffic|Intersection")
    bool bControllerEnabled = true;

    UPROPERTY(BlueprintReadOnly, Category="NIAR|Traffic|Intersection")
    ENIARIntersectionPhase CurrentPhase = ENIARIntersectionPhase::ApproachA_Green;

    UPROPERTY(BlueprintReadOnly, Category="NIAR|Traffic|Intersection")
    float PhaseTimeRemaining = 24.f;

    UPROPERTY(BlueprintReadOnly, Category="NIAR|Traffic|Intersection")
    bool bPedestrianRequestPending = false;

    UFUNCTION(BlueprintCallable, Category="NIAR|Traffic|Intersection")
    void RequestPedestrianCrossing();

    UFUNCTION(BlueprintCallable, Category="NIAR|Traffic|Intersection")
    void SetControllerEnabled(bool bEnabled);

    UFUNCTION(BlueprintPure, Category="NIAR|Traffic|Intersection")
    bool IsApproachAAllowedToProceed() const { return bControllerEnabled && CurrentPhase == ENIARIntersectionPhase::ApproachA_Green; }

    UFUNCTION(BlueprintPure, Category="NIAR|Traffic|Intersection")
    bool IsApproachBAllowedToProceed() const { return bControllerEnabled && CurrentPhase == ENIARIntersectionPhase::ApproachB_Green; }

    UFUNCTION(BlueprintImplementableEvent, Category="NIAR|Traffic|Intersection")
    void OnIntersectionPhaseChanged(ENIARIntersectionPhase NewPhase);

protected:
    virtual void BeginPlay() override;

private:
    void AdvancePhase();
    void ApplyPhaseToSignals();
    void EnterPhase(ENIARIntersectionPhase NewPhase, float Duration);

    bool bInitialized = false;
};

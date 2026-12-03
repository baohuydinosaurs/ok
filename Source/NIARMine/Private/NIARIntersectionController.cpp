#include "NIARIntersectionController.h"

ANIARIntersectionController::ANIARIntersectionController()
{
    PrimaryActorTick.bCanEverTick = true;
    PrimaryActorTick.TickInterval = 0.1f;
}

void ANIARIntersectionController::BeginPlay()
{
    Super::BeginPlay();
    EnterPhase(ENIARIntersectionPhase::ApproachA_Green, FMath::Max(5.f, GreenDuration));
    bInitialized = true;
}

void ANIARIntersectionController::Tick(float DeltaSeconds)
{
    Super::Tick(DeltaSeconds);
    if (!bControllerEnabled || !bInitialized)
    {
        return;
    }

    PhaseTimeRemaining -= DeltaSeconds;
    if (PhaseTimeRemaining <= 0.f)
    {
        AdvancePhase();
    }
}

void ANIARIntersectionController::RequestPedestrianCrossing()
{
    bPedestrianRequestPending = true;
}

void ANIARIntersectionController::SetControllerEnabled(bool bEnabled)
{
    bControllerEnabled = bEnabled;
    if (!bControllerEnabled)
    {
        // Fail-safe: stop both approaches and prohibit crossing while disabled.
        EnterPhase(ENIARIntersectionPhase::AllRedToA, TNumericLimits<float>::Max());
    }
    else
    {
        bPedestrianRequestPending = false;
        EnterPhase(ENIARIntersectionPhase::ApproachA_Green, FMath::Max(5.f, GreenDuration));
    }
}

void ANIARIntersectionController::AdvancePhase()
{
    switch (CurrentPhase)
    {
        case ENIARIntersectionPhase::ApproachA_Green:
            EnterPhase(ENIARIntersectionPhase::ApproachA_Amber, FMath::Max(2.f, AmberDuration));
            break;
        case ENIARIntersectionPhase::ApproachA_Amber:
            EnterPhase(ENIARIntersectionPhase::AllRedToB, FMath::Max(1.f, AllRedDuration));
            break;
        case ENIARIntersectionPhase::AllRedToB:
            EnterPhase(ENIARIntersectionPhase::ApproachB_Green, FMath::Max(5.f, GreenDuration));
            break;
        case ENIARIntersectionPhase::ApproachB_Green:
            EnterPhase(ENIARIntersectionPhase::ApproachB_Amber, FMath::Max(2.f, AmberDuration));
            break;
        case ENIARIntersectionPhase::ApproachB_Amber:
            EnterPhase(ENIARIntersectionPhase::AllRedToA, FMath::Max(1.f, AllRedDuration));
            break;
        case ENIARIntersectionPhase::AllRedToA:
            if (bPedestrianRequestPending)
            {
                bPedestrianRequestPending = false;
                EnterPhase(ENIARIntersectionPhase::PedestrianWalk, FMath::Max(5.f, PedestrianWalkDuration));
            }
            else
            {
                EnterPhase(ENIARIntersectionPhase::ApproachA_Green, FMath::Max(5.f, GreenDuration));
            }
            break;
        case ENIARIntersectionPhase::PedestrianWalk:
            EnterPhase(ENIARIntersectionPhase::PedestrianFlashingClearance, FMath::Max(1.f, PedestrianFlashingDuration));
            break;
        case ENIARIntersectionPhase::PedestrianFlashingClearance:
            EnterPhase(ENIARIntersectionPhase::PedestrianClearance, FMath::Max(1.f, PedestrianClearanceDuration));
            break;
        case ENIARIntersectionPhase::PedestrianClearance:
            EnterPhase(ENIARIntersectionPhase::ApproachA_Green, FMath::Max(5.f, GreenDuration));
            break;
        default:
            EnterPhase(ENIARIntersectionPhase::AllRedToA, TNumericLimits<float>::Max());
            break;
    }
}

void ANIARIntersectionController::EnterPhase(ENIARIntersectionPhase NewPhase, float Duration)
{
    CurrentPhase = NewPhase;
    PhaseTimeRemaining = Duration;
    ApplyPhaseToSignals();
    OnIntersectionPhaseChanged(NewPhase);
}

void ANIARIntersectionController::ApplyPhaseToSignals()
{
    ENIARTrafficSignalAspect AspectA = ENIARTrafficSignalAspect::Red;
    ENIARTrafficSignalAspect AspectB = ENIARTrafficSignalAspect::Red;
    ENIARPedestrianSignalAspect PedestrianAspect = ENIARPedestrianSignalAspect::DontWalk;

    switch (CurrentPhase)
    {
        case ENIARIntersectionPhase::ApproachA_Green:
            AspectA = ENIARTrafficSignalAspect::Green;
            break;
        case ENIARIntersectionPhase::ApproachA_Amber:
            AspectA = ENIARTrafficSignalAspect::Amber;
            break;
        case ENIARIntersectionPhase::ApproachB_Green:
            AspectB = ENIARTrafficSignalAspect::Green;
            break;
        case ENIARIntersectionPhase::ApproachB_Amber:
            AspectB = ENIARTrafficSignalAspect::Amber;
            break;
        case ENIARIntersectionPhase::PedestrianWalk:
            PedestrianAspect = ENIARPedestrianSignalAspect::Walk;
            break;
        case ENIARIntersectionPhase::PedestrianFlashingClearance:
            PedestrianAspect = ENIARPedestrianSignalAspect::FlashingDontWalk;
            break;
        case ENIARIntersectionPhase::AllRedToA:
        case ENIARIntersectionPhase::AllRedToB:
        case ENIARIntersectionPhase::PedestrianClearance:
        default:
            break;
    }

    for (const TObjectPtr<ANIARTrafficSignal>& Signal : ApproachASignals)
    {
        if (IsValid(Signal))
        {
            Signal->SetSignalAspect(AspectA);
        }
    }
    for (const TObjectPtr<ANIARTrafficSignal>& Signal : ApproachBSignals)
    {
        if (IsValid(Signal))
        {
            Signal->SetSignalAspect(AspectB);
        }
    }
    for (const TObjectPtr<ANIARPedestrianSignal>& Signal : PedestrianSignals)
    {
        if (IsValid(Signal))
        {
            Signal->SetPedestrianAspect(PedestrianAspect);
        }
    }
}

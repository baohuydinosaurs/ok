#include "NIARNPCActivityStation.h"
#include "NIARNPCCharacter.h"
#include "NIARNPCNeedsComponent.h"
#include "NIARNPCNavigationComponent.h"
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
    if (!IsValid(NPC) || !CanServe(DestinationTag) || ActiveNPC.Get() == NPC)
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
    return true;
}

void ANIARNPCActivityStation::Tick(float DeltaSeconds)
{
    Super::Tick(DeltaSeconds);
    if (!ActiveNPC.IsValid())
    {
        while (WaitingNPCs.Num() > 0 && !ActiveNPC.IsValid())
        {
            TWeakObjectPtr<ANIARNPCCharacter> Next = WaitingNPCs[0];
            WaitingNPCs.RemoveAt(0);
            if (Next.IsValid() && (StockCount < 0 || StockCount > 0))
            {
                ActiveNPC = Next;
                ServiceSecondsRemaining = FMath::Max(0.1f, ServiceDurationSeconds);
            }
        }
    }
    if (!ActiveNPC.IsValid())
    {
        return;
    }
    if (StockCount == 0)
    {
        ActiveNPC.Reset();
        ServiceSecondsRemaining = 0.0f;
        return;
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
    ActiveNPC.Reset();
    ServiceSecondsRemaining = 0.0f;
    if (!IsValid(NPC))
    {
        return;
    }
    UNIARNPCNeedsComponent* Needs = NPC->GetNeedsComponent();
    if (!Needs || StockCount == 0)
    {
        return;
    }
    if (StockCount > 0)
    {
        --StockCount;
    }
    Needs->ApplyNeedRecovery(
        HungerRecovery,
        ThirstRecovery - ThirstCost,
        EnergyRecovery - EnergyCost,
        SocialRecovery,
        HygieneRecovery);
    if (UNIARNPCNavigationComponent* Navigation = NPC->GetNavigationComponent())
    {
        Navigation->NotifyStationServiceCompleted(this);
    }
}

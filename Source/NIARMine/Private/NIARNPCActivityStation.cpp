#include "NIARNPCActivityStation.h"
#include "NIARNPCCharacter.h"
#include "NIARNPCNeedsComponent.h"
#include "Components/SceneComponent.h"

ANIARNPCActivityStation::ANIARNPCActivityStation()
{
    PrimaryActorTick.bCanEverTick = false;
    SceneRoot = CreateDefaultSubobject<USceneComponent>(TEXT("SceneRoot"));
    SetRootComponent(SceneRoot);
}

bool ANIARNPCActivityStation::CanServe(FName RequestedTag) const
{
    return DestinationTag == RequestedTag && StockCount != 0;
}

bool ANIARNPCActivityStation::TryServeNPC(ANIARNPCCharacter* NPC)
{
    if (!IsValid(NPC) || !CanServe(DestinationTag))
    {
        return false;
    }

    UNIARNPCNeedsComponent* Needs = NPC->GetNeedsComponent();
    if (!Needs)
    {
        return false;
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

    return true;
}

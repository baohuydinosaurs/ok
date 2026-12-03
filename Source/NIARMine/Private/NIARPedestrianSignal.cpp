#include "NIARPedestrianSignal.h"

#include "Components/StaticMeshComponent.h"
#include "Materials/MaterialInstanceDynamic.h"

ANIARPedestrianSignal::ANIARPedestrianSignal()
{
    PrimaryActorTick.bCanEverTick = false;
    SignalMesh = CreateDefaultSubobject<UStaticMeshComponent>(TEXT("SignalMesh"));
    SetRootComponent(SignalMesh);
    SignalMesh->SetCollisionEnabled(ECollisionEnabled::NoCollision);
}

void ANIARPedestrianSignal::BeginPlay()
{
    Super::BeginPlay();
    DynamicMaterials.Reset();
    if (SignalMesh)
    {
        for (int32 Index = 0; Index < SignalMesh->GetNumMaterials(); ++Index)
        {
            DynamicMaterials.Add(SignalMesh->CreateAndSetMaterialInstanceDynamic(Index));
        }
    }
    ApplyAspect();
}

void ANIARPedestrianSignal::SetPedestrianAspect(ENIARPedestrianSignalAspect NewAspect)
{
    if (CurrentAspect == NewAspect)
    {
        return;
    }
    CurrentAspect = NewAspect;
    ApplyAspect();
}

void ANIARPedestrianSignal::ApplyAspect()
{
    const FLinearColor Color = CurrentAspect == ENIARPedestrianSignalAspect::Walk
        ? WalkColor : DontWalkColor;
    for (const TObjectPtr<UMaterialInstanceDynamic>& Material : DynamicMaterials)
    {
        if (Material && !ColorParameter.IsNone())
        {
            Material->SetVectorParameterValue(ColorParameter, Color);
        }
    }
}

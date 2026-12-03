#include "NIARTrafficSignal.h"

#include "Components/StaticMeshComponent.h"
#include "Materials/MaterialInstanceDynamic.h"

ANIARTrafficSignal::ANIARTrafficSignal()
{
    PrimaryActorTick.bCanEverTick = false;
    SignalMesh = CreateDefaultSubobject<UStaticMeshComponent>(TEXT("SignalMesh"));
    SetRootComponent(SignalMesh);
    SignalMesh->SetCollisionEnabled(ECollisionEnabled::NoCollision);
}

void ANIARTrafficSignal::BeginPlay()
{
    Super::BeginPlay();
    DynamicMaterials.Reset();
    if (SignalMesh)
    {
        const int32 MaterialCount = SignalMesh->GetNumMaterials();
        for (int32 Index = 0; Index < MaterialCount; ++Index)
        {
            UMaterialInstanceDynamic* Dynamic = SignalMesh->CreateAndSetMaterialInstanceDynamic(Index);
            DynamicMaterials.Add(Dynamic);
        }
    }
    ApplyAspect();
}

void ANIARTrafficSignal::SetSignalAspect(ENIARTrafficSignalAspect NewAspect)
{
    if (CurrentAspect == NewAspect)
    {
        return;
    }
    CurrentAspect = NewAspect;
    ApplyAspect();
}

void ANIARTrafficSignal::ApplyAspect()
{
    FLinearColor Color = RedColor;
    switch (CurrentAspect)
    {
        case ENIARTrafficSignalAspect::Amber: Color = AmberColor; break;
        case ENIARTrafficSignalAspect::Green: Color = GreenColor; break;
        case ENIARTrafficSignalAspect::Red:
        default: Color = RedColor; break;
    }

    for (const TObjectPtr<UMaterialInstanceDynamic>& Material : DynamicMaterials)
    {
        if (Material && !ColorParameter.IsNone())
        {
            Material->SetVectorParameterValue(ColorParameter, Color);
        }
    }
}

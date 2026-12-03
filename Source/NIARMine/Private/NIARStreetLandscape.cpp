#include "NIARStreetLandscape.h"

#include "Components/SplineComponent.h"
#include "Components/HierarchicalInstancedStaticMeshComponent.h"
#include "Engine/StaticMesh.h"

const FName ANIARStreetLandscape::GeneratedTag(TEXT("NIAR_GeneratedStreetLandscape"));

ANIARStreetLandscape::ANIARStreetLandscape()
{
    PrimaryActorTick.bCanEverTick = false;

    LayoutSpline = CreateDefaultSubobject<USplineComponent>(TEXT("LayoutSpline"));
    SetRootComponent(LayoutSpline);
    LayoutSpline->SetMobility(EComponentMobility::Static);

    LayoutSpline->AddSplinePoint(FVector(-1500.f, 0.f, 0.f), ESplineCoordinateSpace::Local, false);
    LayoutSpline->AddSplinePoint(FVector(0.f, 0.f, 0.f), ESplineCoordinateSpace::Local, false);
    LayoutSpline->AddSplinePoint(FVector(1500.f, 0.f, 0.f), ESplineCoordinateSpace::Local, false);
    LayoutSpline->UpdateSpline();
}

void ANIARStreetLandscape::OnConstruction(const FTransform& Transform)
{
    Super::OnConstruction(Transform);
    if (bRebuildOnConstruction)
    {
        RebuildLandscape();
    }
}

void ANIARStreetLandscape::ClearGeneratedLandscape()
{
    TArray<UHierarchicalInstancedStaticMeshComponent*> Components;
    GetComponents<UHierarchicalInstancedStaticMeshComponent>(Components);

    for (UHierarchicalInstancedStaticMeshComponent* Component : Components)
    {
        if (Component && Component->ComponentHasTag(GeneratedTag))
        {
            RemoveInstanceComponent(Component);
            Component->DestroyComponent();
        }
    }
}

void ANIARStreetLandscape::BuildLayer(const FNIARStreetPropLayer& Layer, int32 LayerIndex)
{
    if (!LayoutSpline || !Layer.Mesh || Layer.Spacing < 50.f)
    {
        return;
    }

    const float SplineLength = LayoutSpline->GetSplineLength();
    if (SplineLength <= 1.f)
    {
        return;
    }

    UHierarchicalInstancedStaticMeshComponent* Instances =
        NewObject<UHierarchicalInstancedStaticMeshComponent>(
            this, UHierarchicalInstancedStaticMeshComponent::StaticClass(),
            MakeUniqueObjectName(this, UHierarchicalInstancedStaticMeshComponent::StaticClass(),
                Layer.LayerName.IsNone() ? FName(TEXT("StreetProps")) : Layer.LayerName));

    if (!Instances)
    {
        return;
    }

    Instances->CreationMethod = EComponentCreationMethod::Instance;
    Instances->ComponentTags.Add(GeneratedTag);
    Instances->SetMobility(EComponentMobility::Static);
    Instances->SetupAttachment(LayoutSpline);
    AddInstanceComponent(Instances);
    Instances->SetStaticMesh(Layer.Mesh);
    Instances->SetCollisionEnabled(bGenerateCollision ? ECollisionEnabled::QueryAndPhysics : ECollisionEnabled::NoCollision);
    Instances->SetCastShadow(Layer.bCastShadow);
    Instances->RegisterComponent();

    FRandomStream Random(RandomSeed + Layer.SeedOffset + LayerIndex * 7919);
    const int32 InstanceCount = FMath::FloorToInt(SplineLength / Layer.Spacing) + 1;

    for (int32 Index = 0; Index < InstanceCount; ++Index)
    {
        const float BaseDistance = FMath::Min(Index * Layer.Spacing, SplineLength);
        const float Distance = FMath::Clamp(
            BaseDistance + Random.FRandRange(-Layer.LongitudinalJitter, Layer.LongitudinalJitter),
            0.f, SplineLength);

        const FVector Centre = LayoutSpline->GetLocationAtDistanceAlongSpline(Distance, ESplineCoordinateSpace::Local);
        const FVector Tangent = LayoutSpline->GetTangentAtDistanceAlongSpline(Distance, ESplineCoordinateSpace::Local).GetSafeNormal();
        const FVector Right = FVector::CrossProduct(FVector::UpVector, Tangent).GetSafeNormal();
        const float SideOffset = Layer.LateralOffset + Random.FRandRange(-Layer.LateralJitter, Layer.LateralJitter);
        const FVector Position = Centre + Right * SideOffset;

        FRotator Rotation = Layer.bAlignToSpline
            ? LayoutSpline->GetRotationAtDistanceAlongSpline(Distance, ESplineCoordinateSpace::Local)
            : FRotator::ZeroRotator;
        if (Layer.bRandomizeYaw)
        {
            Rotation.Yaw += Random.FRandRange(Layer.MinYaw, Layer.MaxYaw);
        }

        const float SafeMinScale = FMath::Max(0.01f, FMath::Min(Layer.MinScale, Layer.MaxScale));
        const float SafeMaxScale = FMath::Max(SafeMinScale, FMath::Max(Layer.MinScale, Layer.MaxScale));
        const float Scale = Random.FRandRange(SafeMinScale, SafeMaxScale);

        Instances->AddInstance(FTransform(Rotation, Position, FVector(Scale)), false);
    }

    Instances->BuildTreeIfOutdated(true, true);
}

void ANIARStreetLandscape::RebuildLandscape()
{
    if (!LayoutSpline)
    {
        return;
    }

    ClearGeneratedLandscape();
    for (int32 Index = 0; Index < PropLayers.Num(); ++Index)
    {
        BuildLayer(PropLayers[Index], Index);
    }
}

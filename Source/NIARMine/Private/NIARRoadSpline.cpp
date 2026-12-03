#include "NIARRoadSpline.h"

#include "Components/SplineComponent.h"
#include "Components/SplineMeshComponent.h"
#include "Engine/StaticMesh.h"

ANIARRoadSpline::ANIARRoadSpline()
{
    PrimaryActorTick.bCanEverTick = false;

    RoadSpline = CreateDefaultSubobject<USplineComponent>(TEXT("RoadSpline"));
    SetRootComponent(RoadSpline);
    RoadSpline->SetMobility(EComponentMobility::Static);

    // Starter shape only. Replace/edit spline control points for the authored road network.
    RoadSpline->ClearSplinePoints(false);
    RoadSpline->AddSplinePoint(FVector(-1000.f, 0.f, 0.f), ESplineCoordinateSpace::Local, false);
    RoadSpline->AddSplinePoint(FVector(0.f, 0.f, 0.f), ESplineCoordinateSpace::Local, false);
    RoadSpline->AddSplinePoint(FVector(1000.f, 250.f, 0.f), ESplineCoordinateSpace::Local, false);
    RoadSpline->UpdateSpline();
}

void ANIARRoadSpline::OnConstruction(const FTransform& Transform)
{
    Super::OnConstruction(Transform);
    if (bRebuildOnConstruction)
    {
        RebuildRoad();
    }
}

void ANIARRoadSpline::ClearGeneratedRoad()
{
    TArray<USplineMeshComponent*> ExistingComponents;
    GetComponents<USplineMeshComponent>(ExistingComponents);

    for (USplineMeshComponent* Component : ExistingComponents)
    {
        if (Component && Component->ComponentHasTag(FName(GeneratedTag)))
        {
            RemoveInstanceComponent(Component);
            Component->DestroyComponent();
        }
    }
}

void ANIARRoadSpline::BuildSplineStrip(UStaticMesh* Mesh, float LateralOffset,
    float WidthScale, const FName& ComponentName)
{
    if (!Mesh || !RoadSpline)
    {
        return;
    }

    const int32 PointCount = RoadSpline->GetNumberOfSplinePoints();
    if (PointCount < 2)
    {
        return;
    }

    const int32 SegmentCount = RoadSpline->IsClosedLoop() ? PointCount : PointCount - 1;
    for (int32 Index = 0; Index < SegmentCount; ++Index)
    {
        const int32 NextIndex = (Index + 1) % PointCount;
        const FVector Start = RoadSpline->GetLocationAtSplinePoint(Index, ESplineCoordinateSpace::Local);
        const FVector End = RoadSpline->GetLocationAtSplinePoint(NextIndex, ESplineCoordinateSpace::Local);
        const FVector StartTangent = RoadSpline->GetTangentAtSplinePoint(Index, ESplineCoordinateSpace::Local);
        const FVector EndTangent = RoadSpline->GetTangentAtSplinePoint(NextIndex, ESplineCoordinateSpace::Local);

        const FVector StartRight = FVector::CrossProduct(FVector::UpVector, StartTangent).GetSafeNormal();
        const FVector EndRight = FVector::CrossProduct(FVector::UpVector, EndTangent).GetSafeNormal();

        USplineMeshComponent* Strip = NewObject<USplineMeshComponent>(
            this, USplineMeshComponent::StaticClass(), MakeUniqueObjectName(this, USplineMeshComponent::StaticClass(), ComponentName));
        if (!Strip)
        {
            continue;
        }

        Strip->CreationMethod = EComponentCreationMethod::Instance;
        Strip->ComponentTags.Add(FName(GeneratedTag));
        Strip->SetMobility(EComponentMobility::Static);
        Strip->SetupAttachment(RoadSpline);
        AddInstanceComponent(Strip);
        Strip->SetStaticMesh(Mesh);
        Strip->SetForwardAxis(ESplineMeshAxis::X, false);
        Strip->SetStartAndEnd(
            Start + StartRight * LateralOffset, StartTangent,
            End + EndRight * LateralOffset, EndTangent, false);
        Strip->SetStartScale(FVector2D(1.f, WidthScale), false);
        Strip->SetEndScale(FVector2D(1.f, WidthScale), false);
        Strip->SetCollisionEnabled(bGenerateCollision ? ECollisionEnabled::QueryAndPhysics : ECollisionEnabled::NoCollision);
        Strip->SetGenerateOverlapEvents(false);
        Strip->RegisterComponent();
    }
}

void ANIARRoadSpline::RebuildRoad()
{
    if (!RoadSpline)
    {
        return;
    }

    ClearGeneratedRoad();

    const float SafeRoadWidth = FMath::Max(100.f, RoadWidth);
    const float SafeSidewalkWidth = FMath::Max(50.f, SidewalkWidth);
    const float SafeCurbWidth = FMath::Max(5.f, CurbWidth);

    // Meshes are authored 100 cm wide across local Y; scale adjusts to configured dimensions.
    BuildSplineStrip(RoadSurfaceMesh, 0.f, SafeRoadWidth / 100.f, TEXT("RoadSurface"));

    if (bGenerateCenterLaneMarking && LaneMarkingMesh)
    {
        BuildSplineStrip(LaneMarkingMesh, 0.f, FMath::Max(0.02f, LaneMarkingWidth / 100.f), TEXT("CenterLaneMarking"));
    }

    if (bGenerateCurbs && CurbMesh)
    {
        const float CurbOffset = SafeRoadWidth * 0.5f + SafeCurbWidth * 0.5f;
        BuildSplineStrip(CurbMesh, -CurbOffset, SafeCurbWidth / 100.f, TEXT("LeftCurb"));
        BuildSplineStrip(CurbMesh, CurbOffset, SafeCurbWidth / 100.f, TEXT("RightCurb"));
    }

    const float SidewalkOffset = SafeRoadWidth * 0.5f + (bGenerateCurbs && CurbMesh ? SafeCurbWidth : 0.f)
        + SidewalkGap + SafeSidewalkWidth * 0.5f;
    if (bGenerateLeftSidewalk)
    {
        BuildSplineStrip(SidewalkMesh, -SidewalkOffset, SafeSidewalkWidth / 100.f, TEXT("LeftSidewalk"));
    }
    if (bGenerateRightSidewalk)
    {
        BuildSplineStrip(SidewalkMesh, SidewalkOffset, SafeSidewalkWidth / 100.f, TEXT("RightSidewalk"));
    }
}

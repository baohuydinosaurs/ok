#include "NIARVehicleRoute.h"

#include "Components/SplineComponent.h"

ANIARVehicleRoute::ANIARVehicleRoute()
{
    PrimaryActorTick.bCanEverTick = false;
    RouteSpline = CreateDefaultSubobject<USplineComponent>(TEXT("RouteSpline"));
    SetRootComponent(RouteSpline);
    RouteSpline->SetMobility(EComponentMobility::Static);
    RouteSpline->AddSplinePoint(FVector(-1000.f, 0.f, 0.f), ESplineCoordinateSpace::Local, false);
    RouteSpline->AddSplinePoint(FVector(0.f, 0.f, 0.f), ESplineCoordinateSpace::Local, false);
    RouteSpline->AddSplinePoint(FVector(1000.f, 0.f, 0.f), ESplineCoordinateSpace::Local, false);
    RouteSpline->UpdateSpline();
}

float ANIARVehicleRoute::GetRouteLength() const
{
    return RouteSpline ? RouteSpline->GetSplineLength() : 0.f;
}

FTransform ANIARVehicleRoute::GetRouteTransform(float DistanceAlongRoute) const
{
    if (!RouteSpline)
    {
        return GetActorTransform();
    }
    return RouteSpline->GetTransformAtDistanceAlongSpline(
        FMath::Clamp(DistanceAlongRoute, 0.f, RouteSpline->GetSplineLength()),
        ESplineCoordinateSpace::World);
}

float ANIARVehicleRoute::FindDistanceAlongRoute(FVector WorldLocation) const
{
    if (!RouteSpline)
    {
        return 0.f;
    }
    const float InputKey = RouteSpline->FindInputKeyClosestToWorldLocation(WorldLocation);
    return RouteSpline->GetDistanceAlongSplineAtSplineInputKey(InputKey);
}

FVector ANIARVehicleRoute::GetDirectionAtDistance(float DistanceAlongRoute) const
{
    return RouteSpline
        ? RouteSpline->GetDirectionAtDistanceAlongSpline(
            FMath::Clamp(DistanceAlongRoute, 0.f, RouteSpline->GetSplineLength()),
            ESplineCoordinateSpace::World)
        : GetActorForwardVector();
}

bool ANIARVehicleRoute::IsDistanceOnRoute(float DistanceAlongRoute) const
{
    return bRouteEnabled && RouteSpline && DistanceAlongRoute >= 0.f &&
        DistanceAlongRoute <= RouteSpline->GetSplineLength();
}

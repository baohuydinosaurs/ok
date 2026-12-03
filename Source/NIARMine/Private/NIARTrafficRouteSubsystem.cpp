#include "NIARTrafficRouteSubsystem.h"

#include "Engine/World.h"
#include "EngineUtils.h"

void UNIARTrafficRouteSubsystem::OnWorldBeginPlay(UWorld& InWorld)
{
    Super::OnWorldBeginPlay(InWorld);
    RefreshRouteRegistry();
}

void UNIARTrafficRouteSubsystem::RefreshRouteRegistry()
{
    Routes.Reset();
    UWorld* World = GetWorld();
    if (!World)
    {
        return;
    }

    for (TActorIterator<ANIARVehicleRoute> It(World); It; ++It)
    {
        ANIARVehicleRoute* Route = *It;
        if (IsValid(Route))
        {
            Routes.Add(Route);
        }
    }
}

TArray<ANIARVehicleRoute*> UNIARTrafficRouteSubsystem::GetEnabledRoutes(ENIARVehicleRouteType RouteType) const
{
    TArray<ANIARVehicleRoute*> Result;
    for (const TObjectPtr<ANIARVehicleRoute>& Route : Routes)
    {
        if (IsValid(Route) && Route->bRouteEnabled && Route->RouteType == RouteType)
        {
            Result.Add(Route.Get());
        }
    }
    return Result;
}

ANIARVehicleRoute* UNIARTrafficRouteSubsystem::FindNearestEnabledRoute(FVector WorldLocation,
    ENIARVehicleRouteType RouteType, float& OutDistanceAlongRoute, float& OutDistanceToRoute) const
{
    ANIARVehicleRoute* BestRoute = nullptr;
    OutDistanceAlongRoute = 0.f;
    OutDistanceToRoute = TNumericLimits<float>::Max();

    for (const TObjectPtr<ANIARVehicleRoute>& Route : Routes)
    {
        if (!IsValid(Route) || !Route->bRouteEnabled || Route->RouteType != RouteType)
        {
            continue;
        }

        const float DistanceAlong = Route->FindDistanceAlongRoute(WorldLocation);
        const FVector ClosestPoint = Route->GetRouteTransform(DistanceAlong).GetLocation();
        const float DistanceToRoute = FVector::Dist(WorldLocation, ClosestPoint);
        if (DistanceToRoute < OutDistanceToRoute)
        {
            BestRoute = Route.Get();
            OutDistanceAlongRoute = DistanceAlong;
            OutDistanceToRoute = DistanceToRoute;
        }
    }
    return BestRoute;
}

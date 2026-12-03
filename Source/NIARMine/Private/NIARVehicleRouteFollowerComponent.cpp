#include "NIARVehicleRouteFollowerComponent.h"

#include "GameFramework/Actor.h"
#include "NIARVehicleRoute.h"
#include "NIARTrafficStopLine.h"

UNIARVehicleRouteFollowerComponent::UNIARVehicleRouteFollowerComponent()
{
    PrimaryComponentTick.bCanEverTick = true;
    PrimaryComponentTick.TickInterval = 0.02f;
}

void UNIARVehicleRouteFollowerComponent::BeginPlay()
{
    Super::BeginPlay();
    if (IsValid(AssignedRoute))
    {
        DistanceAlongRoute = AssignedRoute->FindDistanceAlongRoute(GetOwner()->GetActorLocation());
    }
}

void UNIARVehicleRouteFollowerComponent::StartFollowingRoute(bool bSnapToRoute)
{
    if (!IsValid(AssignedRoute) || !AssignedRoute->bRouteEnabled || !GetOwner())
    {
        bFollowing = false;
        return;
    }

    DistanceAlongRoute = AssignedRoute->FindDistanceAlongRoute(GetOwner()->GetActorLocation());
    if (bSnapToRoute)
    {
        const FTransform RouteTransform = AssignedRoute->GetRouteTransform(DistanceAlongRoute);
        GetOwner()->SetActorLocation(RouteTransform.GetLocation(), false);
        if (bAlignToRoute)
        {
            GetOwner()->SetActorRotation(RouteTransform.GetRotation());
        }
    }
    bFollowing = true;
}

void UNIARVehicleRouteFollowerComponent::StopVehicle()
{
    bFollowing = false;
    CurrentSpeedCmPerSecond = 0.f;
    bStoppedForSignal = false;
}

float UNIARVehicleRouteFollowerComponent::GetTargetSpeedCmPerSecond() const
{
    if (!IsValid(AssignedRoute))
    {
        return 0.f;
    }
    const float RouteLimit = FMath::Max(0.f, AssignedRoute->SpeedLimitKmh) / 0.036f;
    const float Requested = FMath::Max(0.f, CruiseSpeedKmh) / 0.036f;
    return FMath::Min(RouteLimit, Requested);
}

bool UNIARVehicleRouteFollowerComponent::ShouldStopForSignal(float DeltaSeconds, float& OutTargetSpeed) const
{
    OutTargetSpeed = GetTargetSpeedCmPerSecond();
    if (!IsValid(AssignedRoute))
    {
        return false;
    }

    const float Braking = FMath::Max(10.f, BrakingCmPerSecondSquared);
    for (const TObjectPtr<ANIARTrafficStopLine>& StopLine : StopLines)
    {
        if (!IsValid(StopLine) || StopLine->Route != AssignedRoute)
        {
            continue;
        }

        const float DistanceToLine = StopLine->DistanceAlongRoute - DistanceAlongRoute;
        if (DistanceToLine < 0.f)
        {
            continue;
        }

        const bool bCanProceed = StopLine->IsGreenForApproach();
        if (bCanProceed)
        {
            continue;
        }

        const float StoppingDistance = (CurrentSpeedCmPerSecond * CurrentSpeedCmPerSecond) / (2.f * Braking);
        const float TriggerDistance = StoppingDistance + FMath::Max(0.f, StopLineSafetyMargin);
        if (DistanceToLine <= TriggerDistance + CurrentSpeedCmPerSecond * DeltaSeconds)
        {
            OutTargetSpeed = 0.f;
            return true;
        }
    }
    return false;
}

void UNIARVehicleRouteFollowerComponent::TickComponent(float DeltaTime, ELevelTick TickType,
    FActorComponentTickFunction* ThisTickFunction)
{
    Super::TickComponent(DeltaTime, TickType, ThisTickFunction);
    AActor* Owner = GetOwner();
    if (!bFollowing || !IsValid(Owner) || !IsValid(AssignedRoute) || !AssignedRoute->bRouteEnabled)
    {
        return;
    }

    const float RouteLength = AssignedRoute->GetRouteLength();
    if (RouteLength <= KINDA_SMALL_NUMBER)
    {
        StopVehicle();
        return;
    }

    float TargetSpeed = GetTargetSpeedCmPerSecond();
    bStoppedForSignal = ShouldStopForSignal(DeltaTime, TargetSpeed);

    const float SafeAcceleration = FMath::Max(10.f, AccelerationCmPerSecondSquared);
    const float SafeBraking = FMath::Max(10.f, BrakingCmPerSecondSquared);
    const float Rate = TargetSpeed < CurrentSpeedCmPerSecond ? SafeBraking : SafeAcceleration;
    CurrentSpeedCmPerSecond = FMath::FInterpConstantTo(CurrentSpeedCmPerSecond, TargetSpeed, DeltaTime, Rate);

    DistanceAlongRoute += CurrentSpeedCmPerSecond * DeltaTime;
    if (DistanceAlongRoute >= RouteLength)
    {
        if (bLoopRoute)
        {
            DistanceAlongRoute = FMath::Fmod(DistanceAlongRoute, RouteLength);
        }
        else
        {
            DistanceAlongRoute = RouteLength;
            StopVehicle();
        }
    }

    const FTransform RouteTransform = AssignedRoute->GetRouteTransform(DistanceAlongRoute);
    const FVector TargetLocation = RouteTransform.GetLocation();
    const FRotator TargetRotation = bAlignToRoute ? RouteTransform.GetRotation() : Owner->GetActorRotation();
    Owner->SetActorLocationAndRotation(TargetLocation, TargetRotation, true);
}

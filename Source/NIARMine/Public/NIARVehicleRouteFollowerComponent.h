#pragma once

#include "CoreMinimal.h"
#include "Components/ActorComponent.h"
#include "NIARVehicleRouteFollowerComponent.generated.h"

class ANIARVehicleRoute;
class ANIARTrafficStopLine;

/** Lightweight kinematic vehicle route follower with acceleration, braking, and signal stop-line awareness. */
UCLASS(ClassGroup=(NIAR), Blueprintable, meta=(BlueprintSpawnableComponent))
class NIARMINE_API UNIARVehicleRouteFollowerComponent : public UActorComponent
{
    GENERATED_BODY()

public:
    UNIARVehicleRouteFollowerComponent();

    UPROPERTY(EditInstanceOnly, BlueprintReadWrite, Category="NIAR|Traffic|Vehicle")
    TObjectPtr<ANIARVehicleRoute> AssignedRoute;

    UPROPERTY(EditInstanceOnly, BlueprintReadWrite, Category="NIAR|Traffic|Vehicle")
    TArray<TObjectPtr<ANIARTrafficStopLine>> StopLines;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Traffic|Vehicle", meta=(ClampMin="0.0"))
    float CruiseSpeedKmh = 25.f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Traffic|Vehicle", meta=(ClampMin="10.0"))
    float AccelerationCmPerSecondSquared = 240.f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Traffic|Vehicle", meta=(ClampMin="10.0"))
    float BrakingCmPerSecondSquared = 650.f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Traffic|Vehicle", meta=(ClampMin="0.0"))
    float StopLineSafetyMargin = 180.f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Traffic|Vehicle")
    bool bLoopRoute = true;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Traffic|Vehicle")
    bool bAlignToRoute = true;

    UPROPERTY(BlueprintReadOnly, Category="NIAR|Traffic|Vehicle")
    float DistanceAlongRoute = 0.f;

    UPROPERTY(BlueprintReadOnly, Category="NIAR|Traffic|Vehicle")
    float CurrentSpeedCmPerSecond = 0.f;

    UPROPERTY(BlueprintReadOnly, Category="NIAR|Traffic|Vehicle")
    bool bStoppedForSignal = false;

    UFUNCTION(BlueprintCallable, Category="NIAR|Traffic|Vehicle")
    void StartFollowingRoute(bool bSnapToRoute = true);

    UFUNCTION(BlueprintCallable, Category="NIAR|Traffic|Vehicle")
    void StopVehicle();

    UFUNCTION(BlueprintPure, Category="NIAR|Traffic|Vehicle")
    float GetCurrentSpeedKmh() const { return CurrentSpeedCmPerSecond * 0.036f; }

protected:
    virtual void BeginPlay() override;

private:
    virtual void TickComponent(float DeltaTime, ELevelTick TickType,
        FActorComponentTickFunction* ThisTickFunction) override;

    bool ShouldStopForSignal(float DeltaSeconds, float& OutTargetSpeed) const;
    float GetTargetSpeedCmPerSecond() const;
    bool bFollowing = false;
};

#pragma once

#include "CoreMinimal.h"
#include "Subsystems/WorldSubsystem.h"
#include "NIARVehicleRoute.h"
#include "NIARTrafficRouteSubsystem.generated.h"

/** World-local route registry shared by traffic, service, emergency, and pedestrian systems. */
UCLASS()
class NIARMINE_API UNIARTrafficRouteSubsystem : public UWorldSubsystem
{
    GENERATED_BODY()

public:
    virtual void OnWorldBeginPlay(UWorld& InWorld) override;

    UFUNCTION(BlueprintCallable, Category="NIAR|Traffic")
    void RefreshRouteRegistry();

    UFUNCTION(BlueprintPure, Category="NIAR|Traffic")
    TArray<ANIARVehicleRoute*> GetEnabledRoutes(ENIARVehicleRouteType RouteType) const;

    UFUNCTION(BlueprintCallable, Category="NIAR|Traffic")
    ANIARVehicleRoute* FindNearestEnabledRoute(FVector WorldLocation,
        ENIARVehicleRouteType RouteType, float& OutDistanceAlongRoute, float& OutDistanceToRoute) const;

    UFUNCTION(BlueprintPure, Category="NIAR|Traffic")
    int32 GetRegisteredRouteCount() const { return Routes.Num(); }

private:
    UPROPERTY(Transient)
    TArray<TObjectPtr<ANIARVehicleRoute>> Routes;
};

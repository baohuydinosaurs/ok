#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "NIARVehicleRoute.generated.h"

class USplineComponent;

UENUM(BlueprintType)
enum class ENIARVehicleRouteType : uint8
{
    PublicTraffic,
    CampusService,
    Emergency,
    Pedestrian
};

/** Authored route spine for traffic, service vehicles, emergency access, or pedestrian flows. */
UCLASS(Blueprintable)
class NIARMINE_API ANIARVehicleRoute : public AActor
{
    GENERATED_BODY()

public:
    ANIARVehicleRoute();

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|Traffic")
    TObjectPtr<USplineComponent> RouteSpline;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Traffic")
    FName RouteId = TEXT("Campus_Main_Route");

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Traffic")
    ENIARVehicleRouteType RouteType = ENIARVehicleRouteType::PublicTraffic;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Traffic", meta=(ClampMin="1.0", ClampMax="120.0"))
    float SpeedLimitKmh = 30.f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Traffic")
    bool bOneWay = true;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Traffic")
    bool bRouteEnabled = true;

    UFUNCTION(BlueprintPure, Category="NIAR|Traffic")
    float GetRouteLength() const;

    UFUNCTION(BlueprintPure, Category="NIAR|Traffic")
    FTransform GetRouteTransform(float DistanceAlongRoute) const;

    UFUNCTION(BlueprintPure, Category="NIAR|Traffic")
    float FindDistanceAlongRoute(FVector WorldLocation) const;

    UFUNCTION(BlueprintPure, Category="NIAR|Traffic")
    FVector GetDirectionAtDistance(float DistanceAlongRoute) const;

    UFUNCTION(BlueprintPure, Category="NIAR|Traffic")
    bool IsDistanceOnRoute(float DistanceAlongRoute) const;
};

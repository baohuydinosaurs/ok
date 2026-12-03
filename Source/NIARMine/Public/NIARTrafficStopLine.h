#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "NIARTrafficStopLine.generated.h"

class ANIARVehicleRoute;
class ANIARIntersectionController;

UENUM(BlueprintType)
enum class ENIARTrafficApproach : uint8
{
    ApproachA,
    ApproachB
};

/** Route-distance stop marker that reads right-of-way from an intersection controller. */
UCLASS(Blueprintable)
class NIARMINE_API ANIARTrafficStopLine : public AActor
{
    GENERATED_BODY()

public:
    ANIARTrafficStopLine();

    UPROPERTY(EditInstanceOnly, BlueprintReadWrite, Category="NIAR|Traffic|StopLine")
    TObjectPtr<ANIARVehicleRoute> Route;

    UPROPERTY(EditInstanceOnly, BlueprintReadWrite, Category="NIAR|Traffic|StopLine")
    TObjectPtr<ANIARIntersectionController> Controller;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Traffic|StopLine")
    ENIARTrafficApproach Approach = ENIARTrafficApproach::ApproachA;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Traffic|StopLine", meta=(ClampMin="0.0"))
    float DistanceAlongRoute = 0.f;

    UFUNCTION(BlueprintPure, Category="NIAR|Traffic|StopLine")
    bool IsGreenForApproach() const;
};

#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "NIARPedestrianCrossingRequest.generated.h"

class UBoxComponent;
class UPrimitiveComponent;
class ANIARIntersectionController;

/** Overlap request volume for a pedestrian crossing; requests are queued by the intersection controller. */
UCLASS(Blueprintable)
class NIARMINE_API ANIARPedestrianCrossingRequest : public AActor
{
    GENERATED_BODY()

public:
    ANIARPedestrianCrossingRequest();

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|Traffic|Pedestrian")
    TObjectPtr<UBoxComponent> RequestVolume;

    UPROPERTY(EditInstanceOnly, BlueprintReadWrite, Category="NIAR|Traffic|Pedestrian")
    TObjectPtr<ANIARIntersectionController> IntersectionController;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Traffic|Pedestrian")
    bool bPlayerOnly = false;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Traffic|Pedestrian")
    FName RequiredActorTag = NAME_None;

protected:
    virtual void BeginPlay() override;

    UFUNCTION()
    void HandleRequestOverlap(UPrimitiveComponent* OverlappedComponent, AActor* OtherActor,
        UPrimitiveComponent* OtherComp, int32 OtherBodyIndex, bool bFromSweep, const FHitResult& SweepResult);
};

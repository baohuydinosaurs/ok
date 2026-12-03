#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "NIARPedestrianSignal.generated.h"

class UStaticMeshComponent;
class UMaterialInstanceDynamic;

UENUM(BlueprintType)
enum class ENIARPedestrianSignalAspect : uint8
{
    DontWalk,
    Walk,
    FlashingDontWalk
};

/** Pedestrian crossing signal. Flashing state is exposed for Blueprint presentation. */
UCLASS(Blueprintable)
class NIARMINE_API ANIARPedestrianSignal : public AActor
{
    GENERATED_BODY()

public:
    ANIARPedestrianSignal();

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|Traffic|Pedestrian")
    TObjectPtr<UStaticMeshComponent> SignalMesh;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Traffic|Pedestrian")
    FName ColorParameter = TEXT("NIAR_SignalColor");

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Traffic|Pedestrian")
    FLinearColor DontWalkColor = FLinearColor(1.f, 0.01f, 0.01f, 1.f);

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Traffic|Pedestrian")
    FLinearColor WalkColor = FLinearColor(0.01f, 1.f, 0.12f, 1.f);

    UPROPERTY(BlueprintReadOnly, Category="NIAR|Traffic|Pedestrian")
    ENIARPedestrianSignalAspect CurrentAspect = ENIARPedestrianSignalAspect::DontWalk;

    UFUNCTION(BlueprintCallable, Category="NIAR|Traffic|Pedestrian")
    void SetPedestrianAspect(ENIARPedestrianSignalAspect NewAspect);

protected:
    virtual void BeginPlay() override;

private:
    void ApplyAspect();

    UPROPERTY(Transient)
    TArray<TObjectPtr<UMaterialInstanceDynamic>> DynamicMaterials;
};

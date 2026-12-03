#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "NIARTrafficSignal.generated.h"

class UStaticMeshComponent;
class UMaterialInstanceDynamic;

UENUM(BlueprintType)
enum class ENIARTrafficSignalAspect : uint8
{
    Red,
    Amber,
    Green
};

/** One authored traffic signal head. Assign a mesh/material whose emissive color is driven by NIAR_SignalColor. */
UCLASS(Blueprintable)
class NIARMINE_API ANIARTrafficSignal : public AActor
{
    GENERATED_BODY()

public:
    ANIARTrafficSignal();

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|Traffic|Signal")
    TObjectPtr<UStaticMeshComponent> SignalMesh;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Traffic|Signal")
    FName ColorParameter = TEXT("NIAR_SignalColor");

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Traffic|Signal")
    FLinearColor RedColor = FLinearColor(1.f, 0.015f, 0.005f, 1.f);

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Traffic|Signal")
    FLinearColor AmberColor = FLinearColor(1.f, 0.38f, 0.005f, 1.f);

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Traffic|Signal")
    FLinearColor GreenColor = FLinearColor(0.02f, 1.f, 0.08f, 1.f);

    UPROPERTY(BlueprintReadOnly, Category="NIAR|Traffic|Signal")
    ENIARTrafficSignalAspect CurrentAspect = ENIARTrafficSignalAspect::Red;

    UFUNCTION(BlueprintCallable, Category="NIAR|Traffic|Signal")
    void SetSignalAspect(ENIARTrafficSignalAspect NewAspect);

protected:
    virtual void BeginPlay() override;

private:
    void ApplyAspect();

    UPROPERTY(Transient)
    TArray<TObjectPtr<UMaterialInstanceDynamic>> DynamicMaterials;
};

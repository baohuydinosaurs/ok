#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "NIARWeatherSubsystem.h"
#include "NIARWaterFeature.generated.h"

class UBoxComponent;
class UStaticMeshComponent;
class UMaterialInstanceDynamic;
class UPrimitiveComponent;

/** Authored pond, reflecting pool, fountain basin, or decorative water feature. */
UCLASS(Blueprintable)
class NIARMINE_API ANIARWaterFeature : public AActor
{
    GENERATED_BODY()

public:
    ANIARWaterFeature();

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|Environment|Water")
    TObjectPtr<UStaticMeshComponent> WaterSurface;

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|Environment|Water")
    TObjectPtr<UStaticMeshComponent> BankOrBasin;

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|Environment|Water")
    TObjectPtr<UBoxComponent> WaterVolume;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Environment|Water")
    FName RainParameter = TEXT("NIAR_RainIntensity");

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Environment|Water")
    FName WindParameter = TEXT("NIAR_WindStrength");

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Environment|Water")
    FName WetnessParameter = TEXT("NIAR_Wetness");

    UPROPERTY(BlueprintReadOnly, Category="NIAR|Environment|Water")
    float CurrentRainIntensity = 0.f;

    UPROPERTY(BlueprintReadOnly, Category="NIAR|Environment|Water")
    float CurrentWindStrength = 0.f;

    UFUNCTION(BlueprintCallable, Category="NIAR|Environment|Water")
    void RefreshWaterMaterial();

protected:
    virtual void BeginPlay() override;
    virtual void EndPlay(const EEndPlayReason::Type EndPlayReason) override;

    UFUNCTION()
    void HandleWeatherChanged(ENIARWeatherState NewWeather, float NewIntensity,
        float NewWindSpeed, float NewWetness, float NewFogDensity);

    UFUNCTION()
    void HandleWaterBeginOverlap(UPrimitiveComponent* OverlappedComponent, AActor* OtherActor,
        UPrimitiveComponent* OtherComp, int32 OtherBodyIndex, bool bFromSweep, const FHitResult& SweepResult);

    UFUNCTION()
    void HandleWaterEndOverlap(UPrimitiveComponent* OverlappedComponent, AActor* OtherActor,
        UPrimitiveComponent* OtherComp, int32 OtherBodyIndex);

    UFUNCTION(BlueprintImplementableEvent, Category="NIAR|Environment|Water")
    void OnPlayerEnteredWaterFeature(AActor* PlayerActor);

    UFUNCTION(BlueprintImplementableEvent, Category="NIAR|Environment|Water")
    void OnPlayerExitedWaterFeature(AActor* PlayerActor);

private:
    void ApplyWeatherToWater(float Rain, float Wind, float Wetness);

    UPROPERTY(Transient)
    TObjectPtr<UMaterialInstanceDynamic> WaterMaterial;
};

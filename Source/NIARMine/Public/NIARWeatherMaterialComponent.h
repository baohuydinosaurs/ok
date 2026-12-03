#pragma once

#include "CoreMinimal.h"
#include "Components/ActorComponent.h"
#include "NIARWeatherSubsystem.h"
#include "NIARWeatherMaterialComponent.generated.h"

/**
 * Applies weather data to dynamic material instances on an owning actor.
 * Materials opt in by exposing the configured scalar parameter names.
 */
UCLASS(ClassGroup=(NIAR), meta=(BlueprintSpawnableComponent))
class NIARMINE_API UNIARWeatherMaterialComponent : public UActorComponent
{
    GENERATED_BODY()

public:
    UNIARWeatherMaterialComponent();

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Environment|Weather")
    FName WetnessParameter = TEXT("NIAR_Wetness");

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Environment|Weather")
    FName RainParameter = TEXT("NIAR_RainIntensity");

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Environment|Weather")
    FName WindParameter = TEXT("NIAR_WindStrength");

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Environment|Weather")
    FName FogParameter = TEXT("NIAR_FogDensity");

    UFUNCTION(BlueprintCallable, Category="NIAR|Environment|Weather")
    void RefreshWeatherMaterials();

protected:
    virtual void BeginPlay() override;
    virtual void EndPlay(const EEndPlayReason::Type EndPlayReason) override;

    UFUNCTION()
    void HandleWeatherChanged(ENIARWeatherState NewWeather, float NewIntensity,
        float NewWindSpeed, float NewWetness, float NewFogDensity);

private:
    void ApplyWeatherValues(float RainIntensity, float WindSpeed, float Wetness, float FogDensity);

    UPROPERTY(Transient)
    TArray<TObjectPtr<UMaterialInstanceDynamic>> DynamicMaterials;
};

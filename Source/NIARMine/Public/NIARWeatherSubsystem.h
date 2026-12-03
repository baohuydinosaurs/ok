#pragma once

#include "CoreMinimal.h"
#include "Subsystems/WorldSubsystem.h"
#include "NIARWeatherSubsystem.generated.h"

UENUM(BlueprintType)
enum class ENIARWeatherState : uint8
{
    Clear,
    Cloudy,
    Rain,
    Storm,
    Fog
};

DECLARE_DYNAMIC_MULTICAST_DELEGATE_FiveParams(FNIARWeatherChanged, ENIARWeatherState, NewWeather,
    float, Intensity, float, WindSpeed, float, Wetness, float, FogDensity);

/** Deterministic, local weather simulation. Visual/audio actors subscribe to the weather event. */
UCLASS()
class NIARMINE_API UNIARWeatherSubsystem : public UWorldSubsystem
{
    GENERATED_BODY()

public:
    virtual void OnWorldBeginPlay(UWorld& InWorld) override;
    virtual void Deinitialize() override;

    UPROPERTY(BlueprintAssignable, Category="NIAR|Environment|Weather")
    FNIARWeatherChanged OnWeatherChanged;

    UFUNCTION(BlueprintPure, Category="NIAR|Environment|Weather")
    ENIARWeatherState GetWeatherState() const { return WeatherState; }

    UFUNCTION(BlueprintPure, Category="NIAR|Environment|Weather")
    float GetIntensity() const { return Intensity; }

    UFUNCTION(BlueprintPure, Category="NIAR|Environment|Weather")
    float GetWindSpeed() const { return WindSpeed; }

    UFUNCTION(BlueprintPure, Category="NIAR|Environment|Weather")
    FVector2D GetWindDirection() const { return WindDirection; }

    UFUNCTION(BlueprintPure, Category="NIAR|Environment|Weather")
    float GetSurfaceWetness() const { return SurfaceWetness; }

    UFUNCTION(BlueprintPure, Category="NIAR|Environment|Weather")
    float GetFogDensity() const { return FogDensity; }

    UFUNCTION(BlueprintPure, Category="NIAR|Environment|Weather")
    FText GetWeatherDescription() const;

    UFUNCTION(BlueprintCallable, Category="NIAR|Environment|Weather")
    void SetWeather(ENIARWeatherState NewWeather, float NewIntensity = 1.f, int32 DurationMinutes = 180);

    UFUNCTION(BlueprintCallable, Category="NIAR|Environment|Weather")
    void SetWeatherSeed(int32 NewSeed);

private:
    void HandleMinuteAdvanced(float TimeOfDayHours);
    void ApplyWeatherProfile(bool bBroadcast);
    void ChooseNextWeather();

    FDelegateHandle MinuteDelegateHandle;
    FRandomStream RandomStream;

    UPROPERTY(VisibleAnywhere, Category="NIAR|Environment|Weather")
    ENIARWeatherState WeatherState = ENIARWeatherState::Clear;

    UPROPERTY(VisibleAnywhere, Category="NIAR|Environment|Weather", meta=(ClampMin="0.0", ClampMax="1.0"))
    float Intensity = 0.f;

    UPROPERTY(VisibleAnywhere, Category="NIAR|Environment|Weather")
    float WindSpeed = 2.f;

    UPROPERTY(VisibleAnywhere, Category="NIAR|Environment|Weather")
    FVector2D WindDirection = FVector2D(1.f, 0.f);

    UPROPERTY(VisibleAnywhere, Category="NIAR|Environment|Weather", meta=(ClampMin="0.0", ClampMax="1.0"))
    float SurfaceWetness = 0.f;

    UPROPERTY(VisibleAnywhere, Category="NIAR|Environment|Weather", meta=(ClampMin="0.0", ClampMax="1.0"))
    float FogDensity = 0.f;

    UPROPERTY(VisibleAnywhere, Category="NIAR|Environment|Weather")
    int32 MinutesUntilChange = 180;

    UPROPERTY(EditAnywhere, Category="NIAR|Environment|Weather")
    int32 WeatherSeed = 81273;
};

#include "NIARWeatherSubsystem.h"

#include "NIARWorldSubsystem.h"
#include "Engine/World.h"

void UNIARWeatherSubsystem::OnWorldBeginPlay(UWorld& InWorld)
{
    Super::OnWorldBeginPlay(InWorld);
    RandomStream.Initialize(WeatherSeed);
    if (UNIARWorldSubsystem* Clock = GetWorld()->GetSubsystem<UNIARWorldSubsystem>())
    {
        MinuteDelegateHandle = Clock->OnMinuteAdvanced.AddUObject(this, &UNIARWeatherSubsystem::HandleMinuteAdvanced);
    }
    ApplyWeatherProfile(true);
}

void UNIARWeatherSubsystem::Deinitialize()
{
    if (UWorld* World = GetWorld())
    {
        if (UNIARWorldSubsystem* Clock = World->GetSubsystem<UNIARWorldSubsystem>())
        {
            if (MinuteDelegateHandle.IsValid())
            {
                Clock->OnMinuteAdvanced.Remove(MinuteDelegateHandle);
            }
        }
    }
    Super::Deinitialize();
}

void UNIARWeatherSubsystem::SetWeatherSeed(int32 NewSeed)
{
    WeatherSeed = NewSeed;
    RandomStream.Initialize(WeatherSeed);
}

void UNIARWeatherSubsystem::SetWeather(ENIARWeatherState NewWeather, float NewIntensity, int32 DurationMinutes)
{
    WeatherState = NewWeather;
    Intensity = FMath::Clamp(NewIntensity, 0.f, 1.f);
    MinutesUntilChange = FMath::Max(1, DurationMinutes);
    ApplyWeatherProfile(true);
}

void UNIARWeatherSubsystem::HandleMinuteAdvanced(float TimeOfDayHours)
{
    if (MinutesUntilChange > 0)
    {
        --MinutesUntilChange;
    }

    // Wetness decays gradually after precipitation rather than snapping to dry.
    const float WetnessTarget = (WeatherState == ENIARWeatherState::Rain || WeatherState == ENIARWeatherState::Storm)
        ? Intensity : 0.f;
    const float PreviousWetness = SurfaceWetness;
    SurfaceWetness = FMath::FInterpTo(SurfaceWetness, WetnessTarget, 1.f, WetnessTarget > SurfaceWetness ? 0.025f : 0.004f);
    if (FMath::Abs(SurfaceWetness - PreviousWetness) >= 0.005f)
    {
        OnWeatherChanged.Broadcast(WeatherState, Intensity, WindSpeed, SurfaceWetness, FogDensity);
    }

    if (MinutesUntilChange <= 0)
    {
        ChooseNextWeather();
    }
}

void UNIARWeatherSubsystem::ChooseNextWeather()
{
    const float Roll = RandomStream.FRand();
    if (WeatherState == ENIARWeatherState::Storm)
    {
        WeatherState = Roll < 0.55f ? ENIARWeatherState::Rain : ENIARWeatherState::Cloudy;
    }
    else if (WeatherState == ENIARWeatherState::Rain)
    {
        WeatherState = Roll < 0.35f ? ENIARWeatherState::Storm :
            (Roll < 0.8f ? ENIARWeatherState::Cloudy : ENIARWeatherState::Clear);
    }
    else
    {
        WeatherState = Roll < 0.42f ? ENIARWeatherState::Clear :
            (Roll < 0.72f ? ENIARWeatherState::Cloudy :
            (Roll < 0.9f ? ENIARWeatherState::Rain : ENIARWeatherState::Fog));
    }

    Intensity = (WeatherState == ENIARWeatherState::Clear) ? 0.f : RandomStream.FRandRange(0.25f, 1.f);
    MinutesUntilChange = RandomStream.RandRange(90, 360);
    ApplyWeatherProfile(true);
}

void UNIARWeatherSubsystem::ApplyWeatherProfile(bool bBroadcast)
{
    switch (WeatherState)
    {
    case ENIARWeatherState::Clear:
        WindSpeed = RandomStream.FRandRange(0.5f, 4.f);
        FogDensity = 0.f;
        break;
    case ENIARWeatherState::Cloudy:
        WindSpeed = RandomStream.FRandRange(2.f, 8.f);
        FogDensity = 0.02f * Intensity;
        break;
    case ENIARWeatherState::Rain:
        WindSpeed = RandomStream.FRandRange(4.f, 14.f);
        FogDensity = 0.04f * Intensity;
        break;
    case ENIARWeatherState::Storm:
        WindSpeed = RandomStream.FRandRange(12.f, 28.f);
        FogDensity = 0.08f * Intensity;
        break;
    case ENIARWeatherState::Fog:
        WindSpeed = RandomStream.FRandRange(0.f, 3.f);
        FogDensity = FMath::Lerp(0.35f, 0.85f, Intensity);
        break;
    }

    const float Angle = RandomStream.FRandRange(0.f, 2.f * PI);
    WindDirection = FVector2D(FMath::Cos(Angle), FMath::Sin(Angle));
    if (bBroadcast)
    {
        OnWeatherChanged.Broadcast(WeatherState, Intensity, WindSpeed, SurfaceWetness, FogDensity);
    }
}

FText UNIARWeatherSubsystem::GetWeatherDescription() const
{
    const TCHAR* Label = TEXT("Clear");
    switch (WeatherState)
    {
    case ENIARWeatherState::Clear: Label = TEXT("Clear"); break;
    case ENIARWeatherState::Cloudy: Label = TEXT("Cloudy"); break;
    case ENIARWeatherState::Rain: Label = TEXT("Rain"); break;
    case ENIARWeatherState::Storm: Label = TEXT("Storm"); break;
    case ENIARWeatherState::Fog: Label = TEXT("Fog"); break;
    }
    return FText::FromString(FString::Printf(TEXT("%s | intensity %.0f%% | wind %.1f m/s"),
        Label, Intensity * 100.f, WindSpeed));
}

#include "NIARWaterFeature.h"

#include "Components/BoxComponent.h"
#include "Components/StaticMeshComponent.h"
#include "Engine/World.h"
#include "GameFramework/Pawn.h"
#include "Materials/MaterialInstanceDynamic.h"
#include "NIARWeatherSubsystem.h"

ANIARWaterFeature::ANIARWaterFeature()
{
    PrimaryActorTick.bCanEverTick = false;

    BankOrBasin = CreateDefaultSubobject<UStaticMeshComponent>(TEXT("BankOrBasin"));
    SetRootComponent(BankOrBasin);
    BankOrBasin->SetCollisionEnabled(ECollisionEnabled::QueryAndPhysics);

    WaterSurface = CreateDefaultSubobject<UStaticMeshComponent>(TEXT("WaterSurface"));
    WaterSurface->SetupAttachment(BankOrBasin);
    WaterSurface->SetCollisionEnabled(ECollisionEnabled::NoCollision);

    WaterVolume = CreateDefaultSubobject<UBoxComponent>(TEXT("WaterVolume"));
    WaterVolume->SetupAttachment(BankOrBasin);
    WaterVolume->SetBoxExtent(FVector(400.f, 400.f, 80.f));
    WaterVolume->SetCollisionEnabled(ECollisionEnabled::QueryOnly);
    WaterVolume->SetCollisionResponseToAllChannels(ECR_Ignore);
    WaterVolume->SetCollisionResponseToChannel(ECC_Pawn, ECR_Overlap);
    WaterVolume->SetGenerateOverlapEvents(true);
}

void ANIARWaterFeature::BeginPlay()
{
    Super::BeginPlay();

    if (WaterVolume)
    {
        WaterVolume->OnComponentBeginOverlap.AddDynamic(this, &ANIARWaterFeature::HandleWaterBeginOverlap);
        WaterVolume->OnComponentEndOverlap.AddDynamic(this, &ANIARWaterFeature::HandleWaterEndOverlap);
    }

    RefreshWaterMaterial();
    if (UWorld* World = GetWorld())
    {
        if (UNIARWeatherSubsystem* Weather = World->GetSubsystem<UNIARWeatherSubsystem>())
        {
            Weather->OnWeatherChanged.AddDynamic(this, &ANIARWaterFeature::HandleWeatherChanged);
            const float Rain = (Weather->GetWeatherState() == ENIARWeatherState::Rain ||
                Weather->GetWeatherState() == ENIARWeatherState::Storm) ? Weather->GetIntensity() : 0.f;
            ApplyWeatherToWater(Rain, Weather->GetWindSpeed(), Weather->GetSurfaceWetness());
        }
    }
}

void ANIARWaterFeature::EndPlay(const EEndPlayReason::Type EndPlayReason)
{
    if (UWorld* World = GetWorld())
    {
        if (UNIARWeatherSubsystem* Weather = World->GetSubsystem<UNIARWeatherSubsystem>())
        {
            Weather->OnWeatherChanged.RemoveDynamic(this, &ANIARWaterFeature::HandleWeatherChanged);
        }
    }
    WaterMaterial = nullptr;
    Super::EndPlay(EndPlayReason);
}

void ANIARWaterFeature::RefreshWaterMaterial()
{
    WaterMaterial = nullptr;
    if (!WaterSurface || WaterSurface->GetNumMaterials() == 0)
    {
        return;
    }
    UMaterialInterface* BaseMaterial = WaterSurface->GetMaterial(0);
    if (BaseMaterial)
    {
        WaterMaterial = UMaterialInstanceDynamic::Create(BaseMaterial, this);
        WaterSurface->SetMaterial(0, WaterMaterial);
    }
}

void ANIARWaterFeature::HandleWeatherChanged(ENIARWeatherState NewWeather,
    float NewIntensity, float NewWindSpeed, float NewWetness, float NewFogDensity)
{
    const bool bPrecipitation = NewWeather == ENIARWeatherState::Rain || NewWeather == ENIARWeatherState::Storm;
    ApplyWeatherToWater(bPrecipitation ? NewIntensity : 0.f, NewWindSpeed, NewWetness);
}

void ANIARWaterFeature::ApplyWeatherToWater(float Rain, float Wind, float Wetness)
{
    CurrentRainIntensity = FMath::Clamp(Rain, 0.f, 1.f);
    CurrentWindStrength = FMath::Clamp(Wind / 30.f, 0.f, 1.f);
    if (!WaterMaterial)
    {
        return;
    }
    if (!RainParameter.IsNone())
    {
        WaterMaterial->SetScalarParameterValue(RainParameter, CurrentRainIntensity);
    }
    if (!WindParameter.IsNone())
    {
        WaterMaterial->SetScalarParameterValue(WindParameter, CurrentWindStrength);
    }
    if (!WetnessParameter.IsNone())
    {
        WaterMaterial->SetScalarParameterValue(WetnessParameter, FMath::Clamp(Wetness, 0.f, 1.f));
    }
}

void ANIARWaterFeature::HandleWaterBeginOverlap(UPrimitiveComponent* OverlappedComponent, AActor* OtherActor,
    UPrimitiveComponent* OtherComp, int32 OtherBodyIndex, bool bFromSweep, const FHitResult& SweepResult)
{
    const APawn* Pawn = Cast<APawn>(OtherActor);
    if (Pawn && Pawn->IsPlayerControlled())
    {
        OnPlayerEnteredWaterFeature(OtherActor);
    }
}

void ANIARWaterFeature::HandleWaterEndOverlap(UPrimitiveComponent* OverlappedComponent, AActor* OtherActor,
    UPrimitiveComponent* OtherComp, int32 OtherBodyIndex)
{
    const APawn* Pawn = Cast<APawn>(OtherActor);
    if (Pawn && Pawn->IsPlayerControlled())
    {
        OnPlayerExitedWaterFeature(OtherActor);
    }
}

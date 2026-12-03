#include "NIARWeatherMaterialComponent.h"

#include "Components/PrimitiveComponent.h"\n#include "Materials/MaterialInstanceDynamic.h"
#include "Engine/World.h"
#include "GameFramework/Actor.h"

UNIARWeatherMaterialComponent::UNIARWeatherMaterialComponent()
{
    PrimaryComponentTick.bCanEverTick = false;
}

void UNIARWeatherMaterialComponent::BeginPlay()
{
    Super::BeginPlay();
    RefreshWeatherMaterials();

    if (UWorld* World = GetWorld())
    {
        if (UNIARWeatherSubsystem* Weather = World->GetSubsystem<UNIARWeatherSubsystem>())
        {
            Weather->OnWeatherChanged.AddDynamic(this, &UNIARWeatherMaterialComponent::HandleWeatherChanged);
            const float Rain = (Weather->GetWeatherState() == ENIARWeatherState::Rain ||
                Weather->GetWeatherState() == ENIARWeatherState::Storm) ? Weather->GetIntensity() : 0.f;
            ApplyWeatherValues(Rain, Weather->GetWindSpeed(), Weather->GetSurfaceWetness(), Weather->GetFogDensity());
        }
    }
}

void UNIARWeatherMaterialComponent::EndPlay(const EEndPlayReason::Type EndPlayReason)
{
    if (UWorld* World = GetWorld())
    {
        if (UNIARWeatherSubsystem* Weather = World->GetSubsystem<UNIARWeatherSubsystem>())
        {
            Weather->OnWeatherChanged.RemoveDynamic(this, &UNIARWeatherMaterialComponent::HandleWeatherChanged);
        }
    }
    DynamicMaterials.Reset();
    Super::EndPlay(EndPlayReason);
}

void UNIARWeatherMaterialComponent::RefreshWeatherMaterials()
{
    DynamicMaterials.Reset();
    AActor* Owner = GetOwner();
    if (!Owner)
    {
        return;
    }

    TArray<UPrimitiveComponent*> PrimitiveComponents;
    Owner->GetComponents<UPrimitiveComponent>(PrimitiveComponents);
    for (UPrimitiveComponent* Primitive : PrimitiveComponents)
    {
        if (!Primitive)
        {
            continue;
        }

        const int32 MaterialCount = Primitive->GetNumMaterials();
        for (int32 Index = 0; Index < MaterialCount; ++Index)
        {
            UMaterialInterface* BaseMaterial = Primitive->GetMaterial(Index);
            if (!BaseMaterial)
            {
                continue;
            }

            UMaterialInstanceDynamic* DynamicMaterial = Cast<UMaterialInstanceDynamic>(BaseMaterial);
            if (!DynamicMaterial)
            {
                DynamicMaterial = UMaterialInstanceDynamic::Create(BaseMaterial, this);
                Primitive->SetMaterial(Index, DynamicMaterial);
            }
            if (DynamicMaterial)
            {
                DynamicMaterials.Add(DynamicMaterial);
            }
        }
    }
}

void UNIARWeatherMaterialComponent::HandleWeatherChanged(ENIARWeatherState NewWeather,
    float NewIntensity, float NewWindSpeed, float NewWetness, float NewFogDensity)
{
    const bool bIsPrecipitation = NewWeather == ENIARWeatherState::Rain || NewWeather == ENIARWeatherState::Storm;
    ApplyWeatherValues(bIsPrecipitation ? NewIntensity : 0.f, NewWindSpeed, NewWetness, NewFogDensity);
}

void UNIARWeatherMaterialComponent::ApplyWeatherValues(float RainIntensity, float WindSpeed, float Wetness, float FogDensity)
{
    for (UMaterialInstanceDynamic* Material : DynamicMaterials)
    {
        if (!Material)
        {
            continue;
        }
        if (!WetnessParameter.IsNone())
        {
            Material->SetScalarParameterValue(WetnessParameter, FMath::Clamp(Wetness, 0.f, 1.f));
        }
        if (!RainParameter.IsNone())
        {
            Material->SetScalarParameterValue(RainParameter, FMath::Clamp(RainIntensity, 0.f, 1.f));
        }
        if (!WindParameter.IsNone())
        {
            Material->SetScalarParameterValue(WindParameter, FMath::Clamp(WindSpeed / 30.f, 0.f, 1.f));
        }
        if (!FogParameter.IsNone())
        {
            Material->SetScalarParameterValue(FogParameter, FMath::Clamp(FogDensity, 0.f, 1.f));
        }
    }
}

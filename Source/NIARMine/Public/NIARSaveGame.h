#pragma once

#include "CoreMinimal.h"
#include "GameFramework/SaveGame.h"
#include "NIARWeatherSubsystem.h"
#include "NIARSaveGame.generated.h"

USTRUCT()
struct FNIARNPCSaveRecord
{
    GENERATED_BODY()

    UPROPERTY()
    FGuid PersistentId;

    UPROPERTY()
    FText DisplayName;

    UPROPERTY()
    int32 Age = 25;

    UPROPERTY()
    float HeightMeters = 1.72f;

    UPROPERTY()
    FTransform ActorTransform = FTransform::Identity;

    UPROPERTY()
    float Hunger = 85.0f;

    UPROPERTY()
    float Thirst = 90.0f;

    UPROPERTY()
    float Energy = 90.0f;

    UPROPERTY()
    float Social = 70.0f;

    UPROPERTY()
    float Hygiene = 90.0f;
};

UCLASS()
class NIARMINE_API UNIARSaveGame : public USaveGame
{
    GENERATED_BODY()

public:
    UPROPERTY(VisibleAnywhere, Category="NIAR|Save")
    int32 SchemaVersion = 3;

    UPROPERTY(VisibleAnywhere, Category="NIAR|Save")
    int32 SimulationDay = 1;

    UPROPERTY(VisibleAnywhere, Category="NIAR|Save")
    float SimulationHour = 8.0f;

    UPROPERTY(VisibleAnywhere, Category="NIAR|Save")
    FTransform PlayerTransform = FTransform::Identity;

    UPROPERTY(VisibleAnywhere, Category="NIAR|Save")
    bool bHasPlayerTransform = false;

    UPROPERTY(VisibleAnywhere, Category="NIAR|Save")
    bool bHasWeatherState = false;

    UPROPERTY(VisibleAnywhere, Category="NIAR|Save")
    ENIARWeatherState SavedWeatherState = ENIARWeatherState::Clear;

    UPROPERTY(VisibleAnywhere, Category="NIAR|Save")
    float SavedWeatherIntensity = 0.f;

    UPROPERTY(VisibleAnywhere, Category="NIAR|Save")
    TArray<FNIARNPCSaveRecord> NPCRecords;
};

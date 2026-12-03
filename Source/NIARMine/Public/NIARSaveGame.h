#pragma once

#include "CoreMinimal.h"
#include "GameFramework/SaveGame.h"
#include "NIARSaveGame.generated.h"

UCLASS()
class NIARMINE_API UNIARSaveGame : public USaveGame
{
    GENERATED_BODY()

public:
    UPROPERTY(VisibleAnywhere, Category="NIAR|Save")
    int32 SchemaVersion = 1;

    UPROPERTY(VisibleAnywhere, Category="NIAR|Save")
    int32 SimulationDay = 1;

    UPROPERTY(VisibleAnywhere, Category="NIAR|Save")
    float SimulationHour = 8.0f;

    UPROPERTY(VisibleAnywhere, Category="NIAR|Save")
    FTransform PlayerTransform = FTransform::Identity;

    UPROPERTY(VisibleAnywhere, Category="NIAR|Save")
    bool bHasPlayerTransform = false;
};

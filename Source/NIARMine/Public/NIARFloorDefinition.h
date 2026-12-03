#pragma once

#include "CoreMinimal.h"
#include "Engine/DataAsset.h"
#include "NIARFloorDefinition.generated.h"

UENUM(BlueprintType)
enum class ENIARFloorZone : uint8
{
    Basement,
    Lobby,
    Residential,
    Office,
    Retail,
    Recreation,
    Mechanical,
    Restricted
};

/** Data-driven floor identity and access policy. Create assets in the UE editor. */
UCLASS(BlueprintType)
class NIARMINE_API UNIARFloorDefinition : public UDataAsset
{
    GENERATED_BODY()

public:
    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Floor")
    int32 FloorNumber = 0;

    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Floor")
    FText DisplayName;

    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Floor")
    ENIARFloorZone Zone = ENIARFloorZone::Lobby;

    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Floor", meta=(ClampMin="0"))
    int32 RequiredClearance = 0;

    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Floor")
    float WorldHeight = 0.0f;

    UFUNCTION(BlueprintPure, Category="NIAR|Floor")
    bool HasValidTowerFloorNumber() const { return FloorNumber >= -3 && FloorNumber <= 81 && FloorNumber != 0; }
};

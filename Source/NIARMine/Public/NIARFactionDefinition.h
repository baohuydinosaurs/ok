#pragma once

#include "CoreMinimal.h"
#include "Engine/DataAsset.h"
#include "NIARFactionDefinition.generated.h"

class UTexture2D;

/** Stable faction metadata. Reputation values are held separately per actor. */
UCLASS(BlueprintType)
class NIARMINE_API UNIARFactionDefinition : public UDataAsset
{
    GENERATED_BODY()
public:
    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Faction")
    FName FactionId;

    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Faction")
    FText DisplayName;

    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Faction", meta=(MultiLine="true"))
    FText Description;

    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Faction")
    TSoftObjectPtr<UTexture2D> Emblem;
};
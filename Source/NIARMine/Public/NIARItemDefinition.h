#pragma once

#include "CoreMinimal.h"
#include "Engine/PrimaryDataAsset.h"
#include "NIARItemDefinition.generated.h"

UENUM(BlueprintType)
enum class ENIARItemCategory : uint8
{
    General, Key, Document, Food, Drink, Clothing, Tool, Quest
};

/** Author-created item catalog entry. Runtime inventory stores its stable ItemId. */
UCLASS(BlueprintType)
class NIARMINE_API UNIARItemDefinition : public UPrimaryDataAsset
{
    GENERATED_BODY()
public:
    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Item")
    FName ItemId;

    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Item")
    FText DisplayName;

    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Item", meta=(MultiLine="true"))
    FText Description;

    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Item")
    ENIARItemCategory Category = ENIARItemCategory::General;

    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Item", meta=(ClampMin="0"))
    int32 MaxStackSize = 99;

    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Item", meta=(ClampMin="0"))
    int64 BaseValueMinorUnits = 0;

    virtual FPrimaryAssetId GetPrimaryAssetId() const override;
};
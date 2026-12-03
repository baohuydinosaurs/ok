#pragma once

#include "CoreMinimal.h"
#include "Engine/DataAsset.h"
#include "NIARObjectiveDefinition.generated.h"

/** Static objective content. Progress and completion live in the world subsystem. */
UCLASS(BlueprintType)
class NIARMINE_API UNIARObjectiveDefinition : public UDataAsset
{
    GENERATED_BODY()
public:
    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Objective")
    FName ObjectiveId;

    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Objective")
    FText Title;

    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Objective", meta=(MultiLine="true"))
    FText Description;

    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Objective", meta=(ClampMin="1"))
    int32 RequiredCount = 1;

    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Objective", meta=(ClampMin="0"))
    int64 RewardMinorUnits = 0;
};
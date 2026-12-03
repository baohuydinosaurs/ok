#pragma once
#include "CoreMinimal.h"
#include "Engine/DataAsset.h"
#include "NIARWorkTaskDefinition.generated.h"

UCLASS(BlueprintType)
class NIARMINE_API UNIARWorkTaskDefinition : public UDataAsset
{
    GENERATED_BODY()
public:
    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Work") FName TaskId;
    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Work") FText Title;
    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Work", meta=(MultiLine="true")) FText Description;
    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Work", meta=(ClampMin="1")) int32 RequiredWorkUnits = 1;
    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Work", meta=(ClampMin="0")) int64 CompletionBonusMinorUnits = 0;
    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Work") FName DepartmentId;
};
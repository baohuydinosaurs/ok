#pragma once
#include "CoreMinimal.h"
#include "Engine/DataAsset.h"
#include "NIARJobRoleDefinition.generated.h"

UCLASS(BlueprintType)
class NIARMINE_API UNIARJobRoleDefinition : public UDataAsset
{
    GENERATED_BODY()
public:
    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Company") FName RoleId;
    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Company") FText Title;
    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Company", meta=(ClampMin="0")) int64 BasePayPerWorkdayMinorUnits = 0;
    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Company", meta=(ClampMin="0")) int32 RequiredClearance = 0;
    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Company") bool bIsManagement = false;
};
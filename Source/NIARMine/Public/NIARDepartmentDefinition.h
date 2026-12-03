#pragma once
#include "CoreMinimal.h"
#include "Engine/DataAsset.h"
#include "NIARDepartmentDefinition.generated.h"

UCLASS(BlueprintType)
class NIARMINE_API UNIARDepartmentDefinition : public UDataAsset
{
    GENERATED_BODY()
public:
    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Company") FName DepartmentId;
    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Company") FText DisplayName;
    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Company", meta=(MultiLine="true")) FText Purpose;
    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Company") FName ParentDepartmentId;
    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Company") FName OfficePointId;
};
#pragma once
#include "CoreMinimal.h"
#include "Engine/PrimaryDataAsset.h"
#include "NIARCompanyDefinition.generated.h"

UCLASS(BlueprintType)
class NIARMINE_API UNIARCompanyDefinition : public UPrimaryDataAsset
{
    GENERATED_BODY()
public:
    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Company") FName CompanyId;
    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Company") FText LegalName;
    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Company") FText PublicName;
    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Company", meta=(MultiLine="true")) FText Description;
    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Company", meta=(ClampMin="0")) int64 StartingCapitalMinorUnits = 0;
    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Company") FName HeadquartersPointId;
};
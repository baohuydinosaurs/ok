#pragma once
#include "CoreMinimal.h"
#include "Engine/DataAsset.h"
#include "NIARSocialEventDefinition.generated.h"

UCLASS(BlueprintType)
class NIARMINE_API UNIARSocialEventDefinition : public UDataAsset
{
    GENERATED_BODY()
public:
    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Social") FName EventId;
    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Social") FText Title;
    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Social", meta=(MultiLine="true")) FText Description;
    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Social") float AffinityChange = 0.0f;
    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Social") float TrustChange = 0.0f;
};
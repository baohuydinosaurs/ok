#pragma once

#include "CoreMinimal.h"
#include "NIARItemDefinition.h"
#include "NIARKeycardDefinition.generated.h"

/** Keycard catalog entry. Access terminals validate possession by ItemId. */
UCLASS(BlueprintType)
class NIARMINE_API UNIARKeycardDefinition : public UNIARItemDefinition
{
    GENERATED_BODY()
public:
    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Access", meta=(ClampMin="0"))
    int32 ClearanceLevel = 0;

    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Access")
    FName AccessGroupId;
};
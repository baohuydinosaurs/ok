#pragma once
#include "CoreMinimal.h"
#include "Engine/DataAsset.h"
#include "NIARDialogueTopicDefinition.generated.h"

UCLASS(BlueprintType)
class NIARMINE_API UNIARDialogueTopicDefinition : public UDataAsset
{
    GENERATED_BODY()
public:
    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Dialogue") FName TopicId;
    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Dialogue") FText TopicName;
    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Dialogue", meta=(MultiLine="true")) FText PlayerPrompt;
    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Dialogue") FName RequiredRelationshipTag;
};
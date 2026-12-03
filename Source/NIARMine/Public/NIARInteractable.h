#pragma once

#include "CoreMinimal.h"
#include "UObject/Interface.h"
#include "NIARInteractable.generated.h"

UINTERFACE(BlueprintType)
class NIARMINE_API UNIARInteractable : public UInterface
{
    GENERATED_BODY()
};

/** Contract for world objects that the player can use. */
class NIARMINE_API INIARInteractable
{
    GENERATED_BODY()

public:
    UFUNCTION(BlueprintNativeEvent, BlueprintCallable, Category="NIAR|Interaction")
    void Interact(AActor* InteractingActor);

    UFUNCTION(BlueprintNativeEvent, BlueprintCallable, Category="NIAR|Interaction")
    FText GetInteractionPrompt() const;
};

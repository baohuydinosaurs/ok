#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "NIARInteractable.h"
#include "NIARAccessTerminal.generated.h"

UCLASS(Blueprintable)
class NIARMINE_API ANIARAccessTerminal : public AActor, public INIARInteractable
{
    GENERATED_BODY()
public:
    ANIARAccessTerminal();

    virtual void Interact_Implementation(AActor* InteractingActor) override;
    virtual FText GetInteractionPrompt_Implementation() const override;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Access", meta=(ClampMin="0"))
    int32 RequiredClearance = 0;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Access")
    FName RequiredKeycardItemId;

    UFUNCTION(BlueprintPure, Category="NIAR|Access")
    bool CanActorUseTerminal(AActor* User) const;

    UFUNCTION(BlueprintImplementableEvent, Category="NIAR|Access")
    void OnAccessGranted(AActor* User);

    UFUNCTION(BlueprintImplementableEvent, Category="NIAR|Access")
    void OnAccessDenied(AActor* User);
};
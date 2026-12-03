#pragma once
#include "CoreMinimal.h"
#include "Components/ActorComponent.h"
#include "NIARConversationComponent.generated.h"

DECLARE_DYNAMIC_MULTICAST_DELEGATE_TwoParams(FNIARConversationStateChanged, AActor*, ConversationPartner, bool, bIsActive);

UCLASS(ClassGroup=(NIAR), meta=(BlueprintSpawnableComponent))
class NIARMINE_API UNIARConversationComponent : public UActorComponent
{
    GENERATED_BODY()
public:
    UFUNCTION(BlueprintCallable, Category="NIAR|Dialogue") bool BeginConversation(AActor* Partner);
    UFUNCTION(BlueprintCallable, Category="NIAR|Dialogue") void EndConversation();
    UFUNCTION(BlueprintPure, Category="NIAR|Dialogue") bool IsConversationActive() const { return IsValid(ConversationPartner); }
    UFUNCTION(BlueprintPure, Category="NIAR|Dialogue") AActor* GetConversationPartner() const { return ConversationPartner; }
    UPROPERTY(BlueprintAssignable, Category="NIAR|Dialogue") FNIARConversationStateChanged OnConversationStateChanged;
protected:
    UPROPERTY(VisibleInstanceOnly, BlueprintReadOnly, Category="NIAR|Dialogue") TObjectPtr<AActor> ConversationPartner;
};
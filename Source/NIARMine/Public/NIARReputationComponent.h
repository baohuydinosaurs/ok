#pragma once

#include "CoreMinimal.h"
#include "Components/ActorComponent.h"
#include "NIARReputationComponent.generated.h"

DECLARE_DYNAMIC_MULTICAST_DELEGATE_TwoParams(FNIARReputationChanged, FName, FactionId, float, NewValue);

/** Deterministic faction standing from -100 to +100. */
UCLASS(ClassGroup=(NIAR), meta=(BlueprintSpawnableComponent))
class NIARMINE_API UNIARReputationComponent : public UActorComponent
{
    GENERATED_BODY()
public:
    UFUNCTION(BlueprintCallable, Category="NIAR|Reputation")
    float ModifyStanding(FName FactionId, float Delta);

    UFUNCTION(BlueprintPure, Category="NIAR|Reputation")
    float GetStanding(FName FactionId) const;

    UPROPERTY(BlueprintAssignable, Category="NIAR|Reputation")
    FNIARReputationChanged OnReputationChanged;

protected:
    UPROPERTY(VisibleAnywhere, SaveGame, BlueprintReadOnly, Category="NIAR|Reputation")
    TMap<FName, float> StandingByFaction;
};
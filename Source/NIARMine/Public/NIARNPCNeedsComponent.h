#pragma once

#include "CoreMinimal.h"
#include "Components/ActorComponent.h"
#include "NIARNPCNeedsComponent.generated.h"

DECLARE_DYNAMIC_MULTICAST_DELEGATE(FNIARNPCNeedsChanged);
DECLARE_MULTICAST_DELEGATE(FNIARNPCNeedsChangedNative);

/** Deterministic needs simulation. Values are normalized to 0..100. */
UCLASS(ClassGroup=(NIAR), meta=(BlueprintSpawnableComponent))
class NIARMINE_API UNIARNPCNeedsComponent : public UActorComponent
{
    GENERATED_BODY()

public:
    UNIARNPCNeedsComponent();

    UPROPERTY(BlueprintAssignable, Category="NIAR|NPC|Needs")
    FNIARNPCNeedsChanged OnNeedsChanged;
    FNIARNPCNeedsChangedNative OnNeedsChangedNative;

    UFUNCTION(BlueprintPure, Category="NIAR|NPC|Needs")
    float GetHunger() const { return Hunger; }

    UFUNCTION(BlueprintPure, Category="NIAR|NPC|Needs")
    float GetThirst() const { return Thirst; }

    UFUNCTION(BlueprintPure, Category="NIAR|NPC|Needs")
    float GetEnergy() const { return Energy; }

    UFUNCTION(BlueprintPure, Category="NIAR|NPC|Needs")
    float GetSocial() const { return Social; }

    UFUNCTION(BlueprintPure, Category="NIAR|NPC|Needs")
    float GetHygiene() const { return Hygiene; }

    UFUNCTION(BlueprintCallable, Category="NIAR|NPC|Needs")
    void SetNeeds(float NewHunger, float NewThirst, float NewEnergy, float NewSocial, float NewHygiene);

    UFUNCTION(BlueprintCallable, Category="NIAR|NPC|Needs")
    void ApplyNeedRecovery(float HungerRecovery, float ThirstRecovery, float EnergyRecovery,
        float SocialRecovery, float HygieneRecovery);

protected:
    virtual void BeginPlay() override;
    virtual void EndPlay(const EEndPlayReason::Type EndPlayReason) override;

private:
    void HandleMinuteAdvanced(float HourOfDay);
    void ClampNeeds();

    UPROPERTY(VisibleInstanceOnly, BlueprintReadOnly, Category="NIAR|NPC|Needs", meta=(AllowPrivateAccess="true"))
    float Hunger = 85.0f;

    UPROPERTY(VisibleInstanceOnly, BlueprintReadOnly, Category="NIAR|NPC|Needs", meta=(AllowPrivateAccess="true"))
    float Thirst = 90.0f;

    UPROPERTY(VisibleInstanceOnly, BlueprintReadOnly, Category="NIAR|NPC|Needs", meta=(AllowPrivateAccess="true"))
    float Energy = 90.0f;

    UPROPERTY(VisibleInstanceOnly, BlueprintReadOnly, Category="NIAR|NPC|Needs", meta=(AllowPrivateAccess="true"))
    float Social = 70.0f;

    UPROPERTY(VisibleInstanceOnly, BlueprintReadOnly, Category="NIAR|NPC|Needs", meta=(AllowPrivateAccess="true"))
    float Hygiene = 90.0f;

    float LastObservedHour = -1.0f;
};

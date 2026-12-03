#pragma once

#include "CoreMinimal.h"
#include "Components/ActorComponent.h"
#include "NIARNPCScheduleComponent.generated.h"

UENUM(BlueprintType)
enum class ENIARNPCActivity : uint8
{
    Sleeping, Preparing, Commuting, Working, Eating, Exercising, Socializing, Relaxing
};

DECLARE_MULTICAST_DELEGATE_TwoParams(FNIARNPCActivityChanged, ENIARNPCActivity, ENIARNPCActivity);

/** Deterministic schedule evaluator. NPC decisions are local game rules, never LLM-authoritative. */
UCLASS(ClassGroup=(NIAR), meta=(BlueprintSpawnableComponent))
class NIARMINE_API UNIARNPCScheduleComponent : public UActorComponent
{
    GENERATED_BODY()

public:
    UNIARNPCScheduleComponent();

    FNIARNPCActivityChanged OnActivityChanged;

    UFUNCTION(BlueprintCallable, Category="NIAR|NPC")
    ENIARNPCActivity EvaluateActivity(float HourOfDay) const;

    UFUNCTION(BlueprintPure, Category="NIAR|NPC")
    ENIARNPCActivity GetCurrentActivity() const { return CurrentActivity; }

    UFUNCTION(BlueprintCallable, Category="NIAR|NPC")
    void RefreshFromWorldClock();

protected:
    virtual void BeginPlay() override;
    virtual void EndPlay(const EEndPlayReason::Type EndPlayReason) override;
    void HandleMinuteAdvanced(float HourOfDay);
    void SetCurrentActivity(ENIARNPCActivity NewActivity);

    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|NPC|Schedule")
    float WakeHour = 6.5f;

    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|NPC|Schedule")
    float WorkStartHour = 8.5f;

    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|NPC|Schedule")
    float WorkEndHour = 17.5f;

    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|NPC|Schedule")
    float SleepHour = 23.0f;

    UPROPERTY(VisibleInstanceOnly, BlueprintReadOnly, Category="NIAR|NPC")
    ENIARNPCActivity CurrentActivity = ENIARNPCActivity::Relaxing;
};

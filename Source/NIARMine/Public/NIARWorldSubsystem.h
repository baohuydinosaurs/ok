#pragma once

#include "CoreMinimal.h"
#include "Subsystems/WorldSubsystem.h"
#include "NIARWorldSubsystem.generated.h"

DECLARE_MULTICAST_DELEGATE_OneParam(FNIARMinuteAdvanced, float);

/** Deterministic in-game clock. Simulation time is independent of wall-clock time. */
UCLASS()
class NIARMINE_API UNIARWorldSubsystem : public UWorldSubsystem
{
    GENERATED_BODY()

public:
    FNIARMinuteAdvanced OnMinuteAdvanced;

    virtual void OnWorldBeginPlay(UWorld& InWorld) override;
    virtual void Deinitialize() override;

    UFUNCTION(BlueprintPure, Category="NIAR|Simulation")
    int32 GetDay() const { return Day; }

    UFUNCTION(BlueprintPure, Category="NIAR|Simulation")
    float GetTimeOfDayHours() const { return TimeOfDayHours; }

    UFUNCTION(BlueprintPure, Category="NIAR|Simulation")
    FText GetClockText() const;

    UFUNCTION(BlueprintCallable, Category="NIAR|Simulation")
    void SetTimeScale(float NewScale);

    UFUNCTION(BlueprintCallable, Category="NIAR|Simulation")
    void SetSimulationTime(int32 NewDay, float NewHour);

private:
    void AdvanceMinute();

    FTimerHandle MinuteTimer;
    UPROPERTY(VisibleAnywhere, Category="NIAR|Simulation")
    int32 Day = 1;

    UPROPERTY(VisibleAnywhere, Category="NIAR|Simulation")
    float TimeOfDayHours = 8.0f;

    UPROPERTY(EditAnywhere, Category="NIAR|Simulation", meta=(ClampMin="0.01", ClampMax="120.0"))
    float TimeScale = 1.0f;
};

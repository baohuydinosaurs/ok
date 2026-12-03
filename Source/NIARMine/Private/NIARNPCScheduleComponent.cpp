#include "NIARNPCScheduleComponent.h"
#include "NIARWorldSubsystem.h"
#include "Engine/World.h"

UNIARNPCScheduleComponent::UNIARNPCScheduleComponent()
{
    PrimaryComponentTick.bCanEverTick = false;
}

void UNIARNPCScheduleComponent::BeginPlay()
{
    Super::BeginPlay();
    RefreshFromWorldClock();
    if (UWorld* World = GetWorld())
    {
        if (UNIARWorldSubsystem* Clock = World->GetSubsystem<UNIARWorldSubsystem>())
        {
            Clock->OnMinuteAdvanced.AddUObject(this, &UNIARNPCScheduleComponent::HandleMinuteAdvanced);
        }
    }
}

void UNIARNPCScheduleComponent::EndPlay(const EEndPlayReason::Type EndPlayReason)
{
    if (UWorld* World = GetWorld())
    {
        if (UNIARWorldSubsystem* Clock = World->GetSubsystem<UNIARWorldSubsystem>())
        {
            Clock->OnMinuteAdvanced.RemoveAll(this);
        }
    }
    Super::EndPlay(EndPlayReason);
}

void UNIARNPCScheduleComponent::SetCurrentActivity(ENIARNPCActivity NewActivity)
{
    if (CurrentActivity == NewActivity) return;
    const ENIARNPCActivity Previous = CurrentActivity;
    CurrentActivity = NewActivity;
    OnActivityChanged.Broadcast(Previous, CurrentActivity);
}

void UNIARNPCScheduleComponent::HandleMinuteAdvanced(float HourOfDay)
{
    SetCurrentActivity(EvaluateActivity(HourOfDay));
}

ENIARNPCActivity UNIARNPCScheduleComponent::EvaluateActivity(float HourOfDay) const
{
    const float Hour = FMath::Fmod(FMath::Max(0.0f, HourOfDay), 24.0f);
    if (Hour >= SleepHour || Hour < WakeHour) return ENIARNPCActivity::Sleeping;
    if (Hour < WakeHour + 0.75f) return ENIARNPCActivity::Preparing;
    if (Hour >= WorkStartHour - 0.5f && Hour < WorkStartHour) return ENIARNPCActivity::Commuting;
    if (Hour >= WorkStartHour && Hour < WorkEndHour)
    {
        if (Hour >= 12.0f && Hour < 13.0f) return ENIARNPCActivity::Eating;
        return ENIARNPCActivity::Working;
    }
    if (Hour >= WorkEndHour && Hour < WorkEndHour + 1.0f) return ENIARNPCActivity::Commuting;
    if (Hour >= 18.5f && Hour < 19.5f) return ENIARNPCActivity::Eating;
    if (Hour >= 19.5f && Hour < 21.0f) return ENIARNPCActivity::Exercising;
    if (Hour >= 21.0f && Hour < 22.5f) return ENIARNPCActivity::Socializing;
    return ENIARNPCActivity::Relaxing;
}

void UNIARNPCScheduleComponent::RefreshFromWorldClock()
{
    if (const UWorld* World = GetWorld())
    {
        if (const UNIARWorldSubsystem* Clock = World->GetSubsystem<UNIARWorldSubsystem>())
        {
            SetCurrentActivity(EvaluateActivity(Clock->GetTimeOfDayHours()));
        }
    }
}

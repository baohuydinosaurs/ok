#include "NIARWorldSubsystem.h"
#include "Engine/World.h"
#include "TimerManager.h"

void UNIARWorldSubsystem::OnWorldBeginPlay(UWorld& InWorld)
{
    Super::OnWorldBeginPlay(InWorld);
    // One simulated minute per real second at 1x. No paid service or network dependency.
    InWorld.GetTimerManager().SetTimer(MinuteTimer, this, &UNIARWorldSubsystem::AdvanceMinute,
        1.0f, true);
}

void UNIARWorldSubsystem::Deinitialize()
{
    if (UWorld* World = GetWorld())
    {
        World->GetTimerManager().ClearTimer(MinuteTimer);
    }
    Super::Deinitialize();
}

void UNIARWorldSubsystem::AdvanceMinute()
{
    TimeOfDayHours += (TimeScale / 60.0f);
    if (TimeOfDayHours >= 24.0f)
    {
        TimeOfDayHours -= 24.0f;
        ++Day;
    }
    OnMinuteAdvanced.Broadcast(TimeOfDayHours);
}

FText UNIARWorldSubsystem::GetClockText() const
{
    const int32 TotalMinutes = FMath::FloorToInt(TimeOfDayHours * 60.0f);
    return FText::FromString(FString::Printf(TEXT("DAY %d  %02d:%02d"),
        Day, TotalMinutes / 60, TotalMinutes % 60));
}

void UNIARWorldSubsystem::SetTimeScale(float NewScale)
{
    TimeScale = FMath::Clamp(NewScale, 0.01f, 120.0f);
}

void UNIARWorldSubsystem::SetSimulationTime(int32 NewDay, float NewHour)
{
    Day = FMath::Max(1, NewDay);
    TimeOfDayHours = FMath::Fmod(FMath::Max(0.0f, NewHour), 24.0f);
}

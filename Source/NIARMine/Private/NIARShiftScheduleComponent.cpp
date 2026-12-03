#include "NIARShiftScheduleComponent.h"

bool UNIARShiftScheduleComponent::IsWorkingMinute(int32 MinuteOfDay) const
{
    const int32 Minute = FMath::Clamp(MinuteOfDay, 0, 1439);
    for (const FNIARShiftWindow& Shift : Shifts)
    {
        const int32 Start = FMath::Clamp(Shift.StartMinute, 0, 1439);
        const int32 End = FMath::Clamp(Shift.EndMinute, 0, 1440);
        if (Start < End && Minute >= Start && Minute < End) return true;
        if (Start > End && (Minute >= Start || Minute < End)) return true;
    }
    return false;
}

bool UNIARShiftScheduleComponent::IsOnShift(int32 DayOfWeek, int32 MinuteOfDay) const
{
    return WorkingDays.Contains(FMath::Clamp(DayOfWeek, 0, 6)) && IsWorkingMinute(MinuteOfDay);
}
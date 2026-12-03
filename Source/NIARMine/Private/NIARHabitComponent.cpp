#include "NIARHabitComponent.h"
void UNIARHabitComponent::AddOrUpdateHabit(FName HabitId, int32 PreferredMinute, int32 Tolerance, float Strength)
{
    if (HabitId.IsNone() || !FMath::IsFinite(Strength)) return;
    FNIARHabit* H = Habits.FindByPredicate([HabitId](const FNIARHabit& Item){ return Item.HabitId == HabitId; });
    if (!H) H = &Habits.AddDefaulted_GetRef();
    H->HabitId = HabitId; H->PreferredMinuteOfDay = FMath::Clamp(PreferredMinute, 0, 1439);
    H->ToleranceMinutes = FMath::Clamp(Tolerance, 0, 720); H->Strength = FMath::Clamp(Strength, 0.0f, 1.0f);
}
FName UNIARHabitComponent::GetStrongestDueHabit(int32 MinuteOfDay) const
{
    const int32 Now = FMath::Clamp(MinuteOfDay, 0, 1439);
    const FNIARHabit* Best = nullptr; float BestScore = -1.0f;
    for (const FNIARHabit& H : Habits)
    {
        const int32 Direct = FMath::Abs(Now - H.PreferredMinuteOfDay);
        const int32 Distance = FMath::Min(Direct, 1440 - Direct);
        if (Distance > H.ToleranceMinutes) continue;
        const float Score = H.Strength * (1.0f - static_cast<float>(Distance) / FMath::Max(1, H.ToleranceMinutes + 1));
        if (Score > BestScore) { BestScore = Score; Best = &H; }
    }
    return Best ? Best->HabitId : NAME_None;
}
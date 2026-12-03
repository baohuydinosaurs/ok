#include "NIARSocialEventSubsystem.h"
bool UNIARSocialEventSubsystem::RecordEvent(FName EventId, FGuid ParticipantA, FGuid ParticipantB, int64 SimulationMinute)
{
    if (EventId.IsNone() || !ParticipantA.IsValid() || !ParticipantB.IsValid() || ParticipantA == ParticipantB) return false;
    FNIARSocialEventRecord& R = Events.AddDefaulted_GetRef();
    R.EventId = EventId; R.ParticipantA = ParticipantA; R.ParticipantB = ParticipantB; R.SimulationMinute = FMath::Max<int64>(0, SimulationMinute);
    while (Events.Num() > FMath::Max(20, MaxStoredEvents)) Events.RemoveAt(0);
    OnSocialEventRecorded.Broadcast(R); return true;
}
TArray<FNIARSocialEventRecord> UNIARSocialEventSubsystem::GetRecentEvents(int32 MaxCount) const
{
    TArray<FNIARSocialEventRecord> Result;
    const int32 Start = FMath::Max(0, Events.Num() - FMath::Clamp(MaxCount, 0, 500));
    for (int32 I = Start; I < Events.Num(); ++I) Result.Add(Events[I]);
    return Result;
}
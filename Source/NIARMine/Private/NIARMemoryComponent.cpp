#include "NIARMemoryComponent.h"
FGuid UNIARMemoryComponent::RememberEvent(FName EventTag, FText Summary, FGuid OtherPersonId, ENIARMemoryImportance Importance, int64 SimulationMinute)
{
    if (EventTag.IsNone() || Summary.IsEmpty()) return FGuid();
    FNIARMemoryRecord& M = Memories.AddDefaulted_GetRef();
    M.MemoryId = FGuid::NewGuid(); M.EventTag = EventTag; M.Summary = Summary;
    M.OtherPersonId = OtherPersonId; M.Importance = Importance; M.SimulationMinute = FMath::Max<int64>(0, SimulationMinute);
    while (Memories.Num() > FMath::Max(10, MemoryCapacity)) Memories.RemoveAt(0);
    return M.MemoryId;
}
TArray<FNIARMemoryRecord> UNIARMemoryComponent::GetMemoriesForPerson(FGuid PersonId) const
{
    TArray<FNIARMemoryRecord> Result;
    if (!PersonId.IsValid()) return Result;
    for (const FNIARMemoryRecord& M : Memories) if (M.OtherPersonId == PersonId) Result.Add(M);
    return Result;
}
TArray<FNIARMemoryRecord> UNIARMemoryComponent::GetRecentMemories(int32 MaxCount) const
{
    TArray<FNIARMemoryRecord> Result;
    const int32 Start = FMath::Max(0, Memories.Num() - FMath::Clamp(MaxCount, 0, 200));
    for (int32 I = Start; I < Memories.Num(); ++I) Result.Add(Memories[I]);
    return Result;
}
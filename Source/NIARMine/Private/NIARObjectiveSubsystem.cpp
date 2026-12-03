#include "NIARObjectiveSubsystem.h"

bool UNIARObjectiveSubsystem::StartObjective(FName ObjectiveId, int32 RequiredCount)
{
    if (ObjectiveId.IsNone() || RequiredCount <= 0 || Objectives.Contains(ObjectiveId)) return false;
    FNIARObjectiveProgress& Progress = Objectives.Add(ObjectiveId);
    Progress.ObjectiveId = ObjectiveId;
    Progress.RequiredCount = RequiredCount;
    OnObjectiveChanged.Broadcast(ObjectiveId, Progress);
    return true;
}

bool UNIARObjectiveSubsystem::AddObjectiveProgress(FName ObjectiveId, int32 Amount)
{
    FNIARObjectiveProgress* Progress = Objectives.Find(ObjectiveId);
    if (!Progress || Progress->bCompleted || Amount <= 0) return false;
    Progress->CurrentCount = FMath::Min(Progress->RequiredCount, Progress->CurrentCount + Amount);
    Progress->bCompleted = Progress->CurrentCount >= Progress->RequiredCount;
    OnObjectiveChanged.Broadcast(ObjectiveId, *Progress);
    return true;
}

bool UNIARObjectiveSubsystem::GetObjectiveProgress(FName ObjectiveId, FNIARObjectiveProgress& OutProgress) const
{
    if (const FNIARObjectiveProgress* Found = Objectives.Find(ObjectiveId))
    {
        OutProgress = *Found;
        return true;
    }
    return false;
}
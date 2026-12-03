#include "NIARWorkTaskSubsystem.h"
bool UNIARWorkTaskSubsystem::CreateTask(FName TaskId, int32 RequiredUnits, FGuid AssignedEmployee)
{
    if (TaskId.IsNone() || RequiredUnits <= 0 || Tasks.Contains(TaskId)) return false;
    FNIARWorkTaskState& S = Tasks.Add(TaskId);
    S.TaskId = TaskId; S.Required = RequiredUnits; S.AssignedEmployee = AssignedEmployee;
    OnTaskChanged.Broadcast(TaskId, S); return true;
}
bool UNIARWorkTaskSubsystem::AddWork(FName TaskId, FGuid EmployeeId, int32 Units)
{
    FNIARWorkTaskState* S = Tasks.Find(TaskId);
    if (!S || S->bComplete || Units <= 0 || !EmployeeId.IsValid() || S->AssignedEmployee != EmployeeId) return false;
    S->Progress = FMath::Min(S->Required, S->Progress + Units);
    S->bComplete = S->Progress >= S->Required;
    OnTaskChanged.Broadcast(TaskId, *S); return true;
}
bool UNIARWorkTaskSubsystem::GetTask(FName TaskId, FNIARWorkTaskState& OutState) const
{
    if (const FNIARWorkTaskState* S = Tasks.Find(TaskId)) { OutState = *S; return true; }
    return false;
}
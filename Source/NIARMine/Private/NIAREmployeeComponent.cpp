#include "NIAREmployeeComponent.h"
bool UNIAREmployeeComponent::Hire(FName InCompanyId, FName InDepartmentId, FName InRoleId, int64 AgreedDailyPay)
{
    if (InCompanyId.IsNone() || InDepartmentId.IsNone() || InRoleId.IsNone() || AgreedDailyPay < 0 || Status == ENIAREmploymentStatus::Active) return false;
    CompanyId = InCompanyId; DepartmentId = InDepartmentId; RoleId = InRoleId;
    AgreedDailyPayMinorUnits = AgreedDailyPay;
    if (!EmployeeId.IsValid()) EmployeeId = FGuid::NewGuid();
    SetEmploymentStatus(ENIAREmploymentStatus::Active);
    return true;
}
void UNIAREmployeeComponent::SetEmploymentStatus(ENIAREmploymentStatus NewStatus)
{
    if (Status == NewStatus) return;
    Status = NewStatus;
    OnEmploymentChanged.Broadcast(Status);
}
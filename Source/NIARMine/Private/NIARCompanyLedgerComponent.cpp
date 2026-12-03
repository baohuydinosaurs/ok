#include "NIARCompanyLedgerComponent.h"
bool UNIARCompanyLedgerComponent::RecordIncome(int64 Amount)
{
    if (Amount <= 0 || BalanceMinorUnits > MAX_int64 - Amount) return false;
    BalanceMinorUnits += Amount; OnLedgerChanged.Broadcast(BalanceMinorUnits, Amount); return true;
}
bool UNIARCompanyLedgerComponent::RecordExpense(int64 Amount)
{
    if (Amount <= 0 || BalanceMinorUnits < MIN_int64 + Amount) return false;
    BalanceMinorUnits -= Amount; OnLedgerChanged.Broadcast(BalanceMinorUnits, -Amount); return true;
}
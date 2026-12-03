#include "NIARPayrollSubsystem.h"
#include "NIARWalletComponent.h"
#include "NIARCompanyLedgerComponent.h"

bool UNIARPayrollSubsystem::PayEmployee(UNIARCompanyLedgerComponent* CompanyLedger, AActor* Employee, int64 AmountMinorUnits)
{
    if (!IsValid(CompanyLedger) || !IsValid(Employee) || AmountMinorUnits <= 0 || CompanyLedger->GetBalance() < AmountMinorUnits)
    {
        OnPayrollPaid.Broadcast(Employee, AmountMinorUnits, false);
        return false;
    }
    UNIARWalletComponent* Wallet = Employee->FindComponentByClass<UNIARWalletComponent>();
    if (!Wallet || !CompanyLedger->RecordExpense(AmountMinorUnits))
    {
        OnPayrollPaid.Broadcast(Employee, AmountMinorUnits, false);
        return false;
    }
    if (!Wallet->TryCredit(AmountMinorUnits))
    {
        CompanyLedger->RecordIncome(AmountMinorUnits);
        OnPayrollPaid.Broadcast(Employee, AmountMinorUnits, false);
        return false;
    }
    OnPayrollPaid.Broadcast(Employee, AmountMinorUnits, true);
    return true;
}

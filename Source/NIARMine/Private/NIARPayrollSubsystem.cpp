#include "NIARPayrollSubsystem.h"
#include "NIARWalletComponent.h"
bool UNIARPayrollSubsystem::PayEmployee(AActor* Employee, int64 AmountMinorUnits)
{
    if (!IsValid(Employee) || AmountMinorUnits <= 0) { OnPayrollPaid.Broadcast(Employee, AmountMinorUnits, false); return false; }
    UNIARWalletComponent* Wallet = Employee->FindComponentByClass<UNIARWalletComponent>();
    const bool bPaid = Wallet && Wallet->TryCredit(AmountMinorUnits);
    OnPayrollPaid.Broadcast(Employee, AmountMinorUnits, bPaid);
    return bPaid;
}
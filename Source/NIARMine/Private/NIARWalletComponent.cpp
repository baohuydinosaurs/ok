#include "NIARWalletComponent.h"

bool UNIARWalletComponent::TryCredit(int64 Amount)
{
    if (Amount <= 0 || Balance > MAX_int64 - Amount) return false;
    Balance += Amount;
    OnBalanceChanged.Broadcast(Balance, Amount);
    return true;
}

bool UNIARWalletComponent::TryDebit(int64 Amount)
{
    if (Amount <= 0 || Balance < Amount) return false;
    Balance -= Amount;
    OnBalanceChanged.Broadcast(Balance, -Amount);
    return true;
}

bool UNIARWalletComponent::TryTransferTo(UNIARWalletComponent* Recipient, int64 Amount)
{
    if (!Recipient || Recipient == this || Amount <= 0 || Balance < Amount || Recipient->Balance > MAX_int64 - Amount) return false;
    Balance -= Amount;
    Recipient->Balance += Amount;
    OnBalanceChanged.Broadcast(Balance, -Amount);
    Recipient->OnBalanceChanged.Broadcast(Recipient->Balance, Amount);
    return true;
}
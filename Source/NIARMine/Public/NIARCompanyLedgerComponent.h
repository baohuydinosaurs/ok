#pragma once
#include "CoreMinimal.h"
#include "Components/ActorComponent.h"
#include "NIARCompanyLedgerComponent.generated.h"

DECLARE_DYNAMIC_MULTICAST_DELEGATE_TwoParams(FNIARLedgerChanged, int64, Balance, int64, Delta);

/** Company cash ledger in integer minor units. Negative balance is allowed for liabilities. */
UCLASS(ClassGroup=(NIAR), meta=(BlueprintSpawnableComponent))
class NIARMINE_API UNIARCompanyLedgerComponent : public UActorComponent
{
    GENERATED_BODY()
public:
    UFUNCTION(BlueprintPure, Category="NIAR|Company") int64 GetBalance() const { return BalanceMinorUnits; }
    UFUNCTION(BlueprintCallable, Category="NIAR|Company") bool RecordIncome(int64 Amount);
    UFUNCTION(BlueprintCallable, Category="NIAR|Company") bool RecordExpense(int64 Amount);
    UPROPERTY(BlueprintAssignable, Category="NIAR|Company") FNIARLedgerChanged OnLedgerChanged;
protected:
    UPROPERTY(VisibleAnywhere, SaveGame, BlueprintReadOnly, Category="NIAR|Company") int64 BalanceMinorUnits = 0;
};
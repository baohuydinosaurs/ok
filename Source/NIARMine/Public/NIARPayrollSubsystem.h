#pragma once
#include "CoreMinimal.h"
#include "Subsystems/WorldSubsystem.h"
#include "NIARPayrollSubsystem.generated.h"

class UNIARCompanyLedgerComponent;

DECLARE_DYNAMIC_MULTICAST_DELEGATE_ThreeParams(FNIARPayrollPaid, AActor*, Employee, int64, Amount, bool, bSuccess);

/** Explicit payroll settlement. Caller supplies the approved amount; no automatic salary is inferred. */
UCLASS()
class NIARMINE_API UNIARPayrollSubsystem : public UWorldSubsystem
{
    GENERATED_BODY()
public:
    UFUNCTION(BlueprintCallable, Category="NIAR|Company") bool PayEmployee(UNIARCompanyLedgerComponent* CompanyLedger, AActor* Employee, int64 AmountMinorUnits);
    UPROPERTY(BlueprintAssignable, Category="NIAR|Company") FNIARPayrollPaid OnPayrollPaid;
};
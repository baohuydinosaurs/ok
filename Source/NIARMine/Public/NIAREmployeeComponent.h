#pragma once
#include "CoreMinimal.h"
#include "Components/ActorComponent.h"
#include "NIAREmployeeComponent.generated.h"

UENUM(BlueprintType)
enum class ENIAREmploymentStatus : uint8 { Unemployed, Active, OnLeave, Suspended, Terminated };

DECLARE_DYNAMIC_MULTICAST_DELEGATE_OneParam(FNIAREmploymentChanged, ENIAREmploymentStatus, NewStatus);

UCLASS(ClassGroup=(NIAR), meta=(BlueprintSpawnableComponent))
class NIARMINE_API UNIAREmployeeComponent : public UActorComponent
{
    GENERATED_BODY()
public:
    UFUNCTION(BlueprintCallable, Category="NIAR|Company") bool Hire(FName CompanyId, FName DepartmentId, FName RoleId, int64 AgreedDailyPay);
    UFUNCTION(BlueprintCallable, Category="NIAR|Company") void SetEmploymentStatus(ENIAREmploymentStatus NewStatus);
    UFUNCTION(BlueprintPure, Category="NIAR|Company") ENIAREmploymentStatus GetEmploymentStatus() const { return Status; }
    UFUNCTION(BlueprintPure, Category="NIAR|Company") FGuid GetEmployeeId() const { return EmployeeId; }
    UFUNCTION(BlueprintPure, Category="NIAR|Company") int64 GetAgreedDailyPay() const { return AgreedDailyPayMinorUnits; }
    UPROPERTY(BlueprintAssignable, Category="NIAR|Company") FNIAREmploymentChanged OnEmploymentChanged;
protected:
    UPROPERTY(VisibleAnywhere, SaveGame, BlueprintReadOnly, Category="NIAR|Company") FGuid EmployeeId;
    UPROPERTY(VisibleAnywhere, SaveGame, BlueprintReadOnly, Category="NIAR|Company") FName CompanyId;
    UPROPERTY(VisibleAnywhere, SaveGame, BlueprintReadOnly, Category="NIAR|Company") FName DepartmentId;
    UPROPERTY(VisibleAnywhere, SaveGame, BlueprintReadOnly, Category="NIAR|Company") FName RoleId;
    UPROPERTY(VisibleAnywhere, SaveGame, BlueprintReadOnly, Category="NIAR|Company") int64 AgreedDailyPayMinorUnits = 0;
    UPROPERTY(VisibleAnywhere, SaveGame, BlueprintReadOnly, Category="NIAR|Company") ENIAREmploymentStatus Status = ENIAREmploymentStatus::Unemployed;
};
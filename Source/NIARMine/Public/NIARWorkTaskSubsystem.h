#pragma once
#include "CoreMinimal.h"
#include "Subsystems/WorldSubsystem.h"
#include "NIARWorkTaskSubsystem.generated.h"

USTRUCT(BlueprintType)
struct FNIARWorkTaskState
{
    GENERATED_BODY()
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|Work") FName TaskId;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|Work") FGuid AssignedEmployee;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|Work") int32 Progress = 0;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|Work") int32 Required = 1;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|Work") bool bComplete = false;
};
DECLARE_DYNAMIC_MULTICAST_DELEGATE_TwoParams(FNIARWorkTaskChanged, FName, TaskId, const FNIARWorkTaskState&, State);

UCLASS()
class NIARMINE_API UNIARWorkTaskSubsystem : public UWorldSubsystem
{
    GENERATED_BODY()
public:
    UFUNCTION(BlueprintCallable, Category="NIAR|Work") bool CreateTask(FName TaskId, int32 RequiredUnits, FGuid AssignedEmployee);
    UFUNCTION(BlueprintCallable, Category="NIAR|Work") bool AddWork(FName TaskId, FGuid EmployeeId, int32 Units);
    UFUNCTION(BlueprintPure, Category="NIAR|Work") bool GetTask(FName TaskId, FNIARWorkTaskState& OutState) const;
    UPROPERTY(BlueprintAssignable, Category="NIAR|Work") FNIARWorkTaskChanged OnTaskChanged;
private:
    UPROPERTY() TMap<FName, FNIARWorkTaskState> Tasks;
};
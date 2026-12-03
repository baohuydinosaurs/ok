#pragma once

#include "CoreMinimal.h"
#include "Subsystems/WorldSubsystem.h"
#include "NIARObjectiveSubsystem.generated.h"

USTRUCT(BlueprintType)
struct FNIARObjectiveProgress
{
    GENERATED_BODY()

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|Objective")
    FName ObjectiveId;

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|Objective")
    int32 CurrentCount = 0;

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|Objective")
    int32 RequiredCount = 1;

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|Objective")
    bool bCompleted = false;
};

DECLARE_DYNAMIC_MULTICAST_DELEGATE_TwoParams(FNIARObjectiveChanged, FName, ObjectiveId, const FNIARObjectiveProgress&, Progress);

/** Runtime objective ledger. This is not yet connected to SaveGame or a mission UI. */
UCLASS()
class NIARMINE_API UNIARObjectiveSubsystem : public UWorldSubsystem
{
    GENERATED_BODY()
public:
    UFUNCTION(BlueprintCallable, Category="NIAR|Objective")
    bool StartObjective(FName ObjectiveId, int32 RequiredCount);

    UFUNCTION(BlueprintCallable, Category="NIAR|Objective")
    bool AddObjectiveProgress(FName ObjectiveId, int32 Amount = 1);

    UFUNCTION(BlueprintPure, Category="NIAR|Objective")
    bool GetObjectiveProgress(FName ObjectiveId, FNIARObjectiveProgress& OutProgress) const;

    UPROPERTY(BlueprintAssignable, Category="NIAR|Objective")
    FNIARObjectiveChanged OnObjectiveChanged;

private:
    UPROPERTY()
    TMap<FName, FNIARObjectiveProgress> Objectives;
};
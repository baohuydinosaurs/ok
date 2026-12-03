#pragma once
#include "CoreMinimal.h"
#include "Subsystems/WorldSubsystem.h"
#include "NIARSocialEventSubsystem.generated.h"

USTRUCT(BlueprintType)
struct FNIARSocialEventRecord
{
    GENERATED_BODY()
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly) FName EventId;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly) FGuid ParticipantA;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly) FGuid ParticipantB;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly) int64 SimulationMinute = 0;
};
DECLARE_DYNAMIC_MULTICAST_DELEGATE_OneParam(FNIARSocialEventRecorded, const FNIARSocialEventRecord&, Record);

UCLASS()
class NIARMINE_API UNIARSocialEventSubsystem : public UWorldSubsystem
{
    GENERATED_BODY()
public:
    UFUNCTION(BlueprintCallable, Category="NIAR|Social") bool RecordEvent(FName EventId, FGuid ParticipantA, FGuid ParticipantB, int64 SimulationMinute);
    UFUNCTION(BlueprintPure, Category="NIAR|Social") TArray<FNIARSocialEventRecord> GetRecentEvents(int32 MaxCount) const;
    UPROPERTY(BlueprintAssignable, Category="NIAR|Social") FNIARSocialEventRecorded OnSocialEventRecorded;
private:
    UPROPERTY() TArray<FNIARSocialEventRecord> Events;
    UPROPERTY(EditDefaultsOnly, Category="NIAR|Social", meta=(ClampMin="20")) int32 MaxStoredEvents = 500;
};
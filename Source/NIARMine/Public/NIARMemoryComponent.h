#pragma once
#include "CoreMinimal.h"
#include "Components/ActorComponent.h"
#include "NIARMemoryComponent.generated.h"

UENUM(BlueprintType)
enum class ENIARMemoryImportance : uint8 { Minor, Normal, Important, Defining };

USTRUCT(BlueprintType)
struct FNIARMemoryRecord
{
    GENERATED_BODY()
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, SaveGame) FGuid MemoryId;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, SaveGame) FGuid OtherPersonId;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, SaveGame) FName EventTag;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, SaveGame) FText Summary;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, SaveGame) ENIARMemoryImportance Importance = ENIARMemoryImportance::Normal;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, SaveGame) int64 SimulationMinute = 0;
};

UCLASS(ClassGroup=(NIAR), meta=(BlueprintSpawnableComponent))
class NIARMINE_API UNIARMemoryComponent : public UActorComponent
{
    GENERATED_BODY()
public:
    UFUNCTION(BlueprintCallable, Category="NIAR|Social") FGuid RememberEvent(FName EventTag, FText Summary, FGuid OtherPersonId, ENIARMemoryImportance Importance, int64 SimulationMinute);
    UFUNCTION(BlueprintPure, Category="NIAR|Social") TArray<FNIARMemoryRecord> GetMemoriesForPerson(FGuid PersonId) const;
    UFUNCTION(BlueprintPure, Category="NIAR|Social") TArray<FNIARMemoryRecord> GetRecentMemories(int32 MaxCount) const;
protected:
    UPROPERTY(VisibleAnywhere, SaveGame, BlueprintReadOnly, Category="NIAR|Social") TArray<FNIARMemoryRecord> Memories;
    UPROPERTY(EditDefaultsOnly, Category="NIAR|Social", meta=(ClampMin="10")) int32 MemoryCapacity = 200;
};
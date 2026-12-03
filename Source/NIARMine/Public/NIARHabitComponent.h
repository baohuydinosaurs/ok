#pragma once
#include "CoreMinimal.h"
#include "Components/ActorComponent.h"
#include "NIARHabitComponent.generated.h"

USTRUCT(BlueprintType)
struct FNIARHabit
{
    GENERATED_BODY()
    UPROPERTY(EditAnywhere, BlueprintReadWrite, SaveGame) FName HabitId;
    UPROPERTY(EditAnywhere, BlueprintReadWrite, SaveGame) int32 PreferredMinuteOfDay = 480;
    UPROPERTY(EditAnywhere, BlueprintReadWrite, SaveGame) int32 ToleranceMinutes = 30;
    UPROPERTY(EditAnywhere, BlueprintReadWrite, SaveGame) float Strength = 0.5f;
};

UCLASS(ClassGroup=(NIAR), meta=(BlueprintSpawnableComponent))
class NIARMINE_API UNIARHabitComponent : public UActorComponent
{
    GENERATED_BODY()
public:
    UFUNCTION(BlueprintCallable, Category="NIAR|NPC|Habits") void AddOrUpdateHabit(FName HabitId, int32 PreferredMinute, int32 Tolerance, float Strength);
    UFUNCTION(BlueprintPure, Category="NIAR|NPC|Habits") FName GetStrongestDueHabit(int32 MinuteOfDay) const;
    UFUNCTION(BlueprintPure, Category="NIAR|NPC|Habits") TArray<FNIARHabit> GetHabits() const { return Habits; }
protected:
    UPROPERTY(VisibleAnywhere, SaveGame, BlueprintReadOnly, Category="NIAR|NPC|Habits") TArray<FNIARHabit> Habits;
};
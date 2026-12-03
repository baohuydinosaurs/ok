#pragma once
#include "CoreMinimal.h"
#include "Components/ActorComponent.h"
#include "NIARShiftScheduleComponent.generated.h"

USTRUCT(BlueprintType)
struct FNIARShiftWindow
{
    GENERATED_BODY()
    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Work") int32 StartMinute = 9 * 60;
    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Work") int32 EndMinute = 17 * 60;
};

UCLASS(ClassGroup=(NIAR), meta=(BlueprintSpawnableComponent))
class NIARMINE_API UNIARShiftScheduleComponent : public UActorComponent
{
    GENERATED_BODY()
public:
    UFUNCTION(BlueprintPure, Category="NIAR|Work") bool IsOnShift(int32 DayOfWeek, int32 MinuteOfDay) const;
    UFUNCTION(BlueprintPure, Category="NIAR|Work") bool IsWorkingMinute(int32 MinuteOfDay) const;
protected:
    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Work") TArray<int32> WorkingDays = {1,2,3,4,5};
    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Work") TArray<FNIARShiftWindow> Shifts;
};
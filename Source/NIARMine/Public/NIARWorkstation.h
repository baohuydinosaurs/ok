#pragma once
#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "NIARWorkstation.generated.h"

UCLASS(Blueprintable)
class NIARMINE_API ANIARWorkstation : public AActor
{
    GENERATED_BODY()
public:
    ANIARWorkstation();
    UPROPERTY(EditInstanceOnly, BlueprintReadOnly, Category="NIAR|Work") FName WorkstationId;
    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Work") FName DepartmentId;
    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Work") FName RequiredRoleId;
    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Work") int32 RequiredClearance = 0;
    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Work") FTransform WorkPose = FTransform::Identity;
    UFUNCTION(BlueprintImplementableEvent, Category="NIAR|Work") void OnEmployeeStartedWork(AActor* Employee);
    UFUNCTION(BlueprintImplementableEvent, Category="NIAR|Work") void OnEmployeeStoppedWork(AActor* Employee);
};
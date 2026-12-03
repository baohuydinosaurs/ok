#pragma once

#include "CoreMinimal.h"
#include "Components/ActorComponent.h"
#include "NIARAccessComponent.generated.h"

/** Deterministic local access clearance. Authoritative permissions never depend on an LLM. */
UCLASS(ClassGroup=(NIAR), meta=(BlueprintSpawnableComponent))
class NIARMINE_API UNIARAccessComponent : public UActorComponent
{
    GENERATED_BODY()

public:
    UFUNCTION(BlueprintPure, Category="NIAR|Access")
    int32 GetClearanceLevel() const { return ClearanceLevel; }

    UFUNCTION(BlueprintCallable, Category="NIAR|Access")
    void SetClearanceLevel(int32 NewLevel) { ClearanceLevel = FMath::Max(0, NewLevel); }

    UFUNCTION(BlueprintPure, Category="NIAR|Access")
    bool CanAccess(int32 RequiredLevel) const { return ClearanceLevel >= RequiredLevel; }

protected:
    UPROPERTY(EditDefaultsOnly, BlueprintReadOnly, Category="NIAR|Access", meta=(ClampMin="0"))
    int32 ClearanceLevel = 0;
};

#pragma once
#include "CoreMinimal.h"
#include "Components/ActorComponent.h"
#include "NIARNPCScheduleComponent.h"
#include "NIARNPCNavigationComponent.generated.h"
UCLASS(ClassGroup=(NIAR), meta=(BlueprintSpawnableComponent))
class NIARMINE_API UNIARNPCNavigationComponent : public UActorComponent
{
    GENERATED_BODY()
public:
    UNIARNPCNavigationComponent();
    UFUNCTION(BlueprintCallable, Category="NIAR|NPC|Navigation")
    void RefreshActivityDestination();

    UFUNCTION(BlueprintCallable, Category="NIAR|NPC|Navigation")
    void NotifyStationServiceCompleted(AActor* Station);
    UFUNCTION(BlueprintPure, Category="NIAR|NPC|Navigation")
    bool HasActivityDestination() const { return bHasActivityDestination; }
protected:
    virtual void BeginPlay() override;
    virtual void EndPlay(const EEndPlayReason::Type EndPlayReason) override;
private:
    void HandleActivityChanged(ENIARNPCActivity Previous, ENIARNPCActivity Current);
    void HandleNeedsChanged();
    UFUNCTION()
    void HandleMoveCompleted(struct FAIRequestID RequestId, TEnumAsByte<enum EPathFollowingResult::Type> Result);
    void CompleteDestinationActivity();
    FName GetNeedDrivenDestinationTag(const class UNIARNPCNeedsComponent* Needs) const;
    FName GetDestinationTag(ENIARNPCActivity Activity) const;
    UPROPERTY(EditDefaultsOnly, Category="NIAR|NPC|Navigation", meta=(ClampMin="50.0"))
    float AcceptanceRadius = 120.0f;
    UPROPERTY(VisibleInstanceOnly, Category="NIAR|NPC|Navigation")
    bool bHasActivityDestination = false;

    FName CurrentDestinationTag = NAME_None;
    TWeakObjectPtr<AActor> CurrentDestinationActor;
};

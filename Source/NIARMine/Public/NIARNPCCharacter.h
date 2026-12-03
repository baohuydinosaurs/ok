#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Character.h"
#include "NIARNPCCharacter.generated.h"

class UNIARNPCScheduleComponent;
class UNIARNPCNeedsComponent;
class UNIARNPCNavigationComponent;
class UNIAREmployeeComponent;
class UNIARSocialProfileComponent;
class UNIARRelationshipComponent;
class UNIARMemoryComponent;
class UNIAREmotionComponent;
class UNIARHabitComponent;
class UNIARFamilyComponent;
class UNIARConversationComponent;

/** Base human NPC. Identity constraints are enforced in native code. */
UCLASS()
class NIARMINE_API ANIARNPCCharacter : public ACharacter
{
    GENERATED_BODY()

public:
    ANIARNPCCharacter();

    virtual void OnConstruction(const FTransform& Transform) override;
    virtual void BeginPlay() override;

    UFUNCTION(BlueprintPure, Category="NIAR|NPC|Identity")
    int32 GetAge() const { return Age; }

    UFUNCTION(BlueprintPure, Category="NIAR|NPC|Identity")
    float GetHeightMeters() const { return HeightMeters; }

    UFUNCTION(BlueprintPure, Category="NIAR|NPC|Identity")
    FText GetDisplayName() const { return DisplayName; }

    UFUNCTION(BlueprintImplementableEvent, Category="NIAR|NPC|Animation")
    void OnWaitingRoomSeatStateChanged(bool bIsSeated, int32 SeatIndex);

    UFUNCTION(BlueprintCallable, Category="NIAR|NPC|Identity")
    void SetIdentity(FText NewDisplayName, int32 NewAge, float NewHeightMeters);

    UFUNCTION(BlueprintPure, Category="NIAR|NPC")
    UNIARNPCScheduleComponent* GetScheduleComponent() const { return ScheduleComponent; }

    UFUNCTION(BlueprintPure, Category="NIAR|NPC")
    UNIARNPCNeedsComponent* GetNeedsComponent() const { return NeedsComponent; }

    UFUNCTION(BlueprintPure, Category="NIAR|NPC|Navigation")
    UNIARNPCNavigationComponent* GetNavigationComponent() const { return NavigationComponent; }

    UFUNCTION(BlueprintPure, Category="NIAR|NPC|Employment")
    UNIAREmployeeComponent* GetEmployeeComponent() const { return EmployeeComponent; }

    UFUNCTION(BlueprintPure, Category="NIAR|NPC|Social") UNIARSocialProfileComponent* GetSocialProfile() const { return SocialProfileComponent; }
    UFUNCTION(BlueprintPure, Category="NIAR|NPC|Social") UNIARRelationshipComponent* GetRelationships() const { return RelationshipComponent; }
    UFUNCTION(BlueprintPure, Category="NIAR|NPC|Social") UNIARMemoryComponent* GetMemory() const { return MemoryComponent; }
    UFUNCTION(BlueprintPure, Category="NIAR|NPC|Social") UNIAREmotionComponent* GetEmotion() const { return EmotionComponent; }
    UFUNCTION(BlueprintPure, Category="NIAR|NPC|Social") UNIARHabitComponent* GetHabits() const { return HabitComponent; }
    UFUNCTION(BlueprintPure, Category="NIAR|NPC|Social") UNIARFamilyComponent* GetFamily() const { return FamilyComponent; }
    UFUNCTION(BlueprintPure, Category="NIAR|NPC|Social") UNIARConversationComponent* GetConversation() const { return ConversationComponent; }

    UFUNCTION(BlueprintPure, Category="NIAR|NPC|Identity")
    FGuid GetPersistentId() const { return PersistentId; }

    UFUNCTION(BlueprintCallable, Category="NIAR|NPC|Identity")
    void SetPersistentId(FGuid NewId);

protected:
    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|NPC|Identity")
    FText DisplayName;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|NPC|Identity", meta=(ClampMin="25", ClampMax="50"))
    int32 Age = 25;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|NPC|Identity", meta=(ClampMin="1.681", ClampMax="2.5", Units="m"))
    float HeightMeters = 1.72f;

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|NPC")
    TObjectPtr<UNIARNPCScheduleComponent> ScheduleComponent;

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|NPC")
    TObjectPtr<UNIARNPCNeedsComponent> NeedsComponent;

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|NPC|Navigation")
    TObjectPtr<UNIARNPCNavigationComponent> NavigationComponent;

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|NPC|Employment")
    TObjectPtr<UNIAREmployeeComponent> EmployeeComponent;

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|NPC|Social") TObjectPtr<UNIARSocialProfileComponent> SocialProfileComponent;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|NPC|Social") TObjectPtr<UNIARRelationshipComponent> RelationshipComponent;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|NPC|Social") TObjectPtr<UNIARMemoryComponent> MemoryComponent;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|NPC|Social") TObjectPtr<UNIAREmotionComponent> EmotionComponent;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|NPC|Social") TObjectPtr<UNIARHabitComponent> HabitComponent;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|NPC|Social") TObjectPtr<UNIARFamilyComponent> FamilyComponent;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|NPC|Social") TObjectPtr<UNIARConversationComponent> ConversationComponent;

    UPROPERTY(VisibleInstanceOnly, BlueprintReadOnly, Category="NIAR|NPC|Identity")
    FGuid PersistentId;

private:
    void ApplyValidatedIdentity();
};

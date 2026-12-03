#pragma once
#include "CoreMinimal.h"
#include "Components/ActorComponent.h"
#include "NIARRelationshipComponent.generated.h"

UENUM(BlueprintType)
enum class ENIARRelationshipType : uint8 { Acquaintance, Friend, CloseFriend, Partner, Spouse, Colleague, Rival, Family };

USTRUCT(BlueprintType)
struct FNIARRelationshipRecord
{
    GENERATED_BODY()
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, SaveGame) FGuid OtherPersonId;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, SaveGame) ENIARRelationshipType Type = ENIARRelationshipType::Acquaintance;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, SaveGame) float Affinity = 0.0f;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, SaveGame) float Trust = 0.0f;
};

DECLARE_DYNAMIC_MULTICAST_DELEGATE_TwoParams(FNIARRelationshipChanged, FGuid, PersonId, const FNIARRelationshipRecord&, Record);

UCLASS(ClassGroup=(NIAR), meta=(BlueprintSpawnableComponent))
class NIARMINE_API UNIARRelationshipComponent : public UActorComponent
{
    GENERATED_BODY()
public:
    UFUNCTION(BlueprintCallable, Category="NIAR|Social") bool SetRelationship(FGuid PersonId, ENIARRelationshipType Type, float AffinityDelta, float TrustDelta);
    UFUNCTION(BlueprintPure, Category="NIAR|Social") bool GetRelationship(FGuid PersonId, FNIARRelationshipRecord& OutRecord) const;
    UPROPERTY(BlueprintAssignable, Category="NIAR|Social") FNIARRelationshipChanged OnRelationshipChanged;
protected:
    UPROPERTY(VisibleAnywhere, SaveGame, BlueprintReadOnly, Category="NIAR|Social") TMap<FGuid, FNIARRelationshipRecord> Relationships;
};
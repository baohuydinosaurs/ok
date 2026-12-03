#pragma once
#include "CoreMinimal.h"
#include "Components/ActorComponent.h"
#include "NIARFamilyComponent.generated.h"

UENUM(BlueprintType)
enum class ENIARFamilyRole : uint8 { Parent, Child, Sibling, Grandparent, Grandchild, Spouse, Cousin, OtherRelative };

USTRUCT(BlueprintType)
struct FNIARFamilyLink
{
    GENERATED_BODY()
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, SaveGame) FGuid RelativeId;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, SaveGame) ENIARFamilyRole Role = ENIARFamilyRole::OtherRelative;
};

UCLASS(ClassGroup=(NIAR), meta=(BlueprintSpawnableComponent))
class NIARMINE_API UNIARFamilyComponent : public UActorComponent
{
    GENERATED_BODY()
public:
    UFUNCTION(BlueprintCallable, Category="NIAR|Social") bool AddFamilyLink(FGuid RelativeId, ENIARFamilyRole Role);
    UFUNCTION(BlueprintPure, Category="NIAR|Social") TArray<FNIARFamilyLink> GetFamilyLinks() const { return FamilyLinks; }
protected:
    UPROPERTY(VisibleAnywhere, SaveGame, BlueprintReadOnly, Category="NIAR|Social") TArray<FNIARFamilyLink> FamilyLinks;
};
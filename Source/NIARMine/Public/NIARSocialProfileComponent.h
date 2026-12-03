#pragma once
#include "CoreMinimal.h"
#include "Components/ActorComponent.h"
#include "NIARSocialProfileComponent.generated.h"

UENUM(BlueprintType)
enum class ENIARSocialPersonality : uint8 { Reserved, Friendly, Confident, Curious, Cautious, Ambitious, Empathetic };

UCLASS(ClassGroup=(NIAR), meta=(BlueprintSpawnableComponent))
class NIARMINE_API UNIARSocialProfileComponent : public UActorComponent
{
    GENERATED_BODY()
public:
    UFUNCTION(BlueprintPure, Category="NIAR|Social") FText GetPublicDisplayName() const { return PublicDisplayName; }
    UFUNCTION(BlueprintPure, Category="NIAR|Social") ENIARSocialPersonality GetPersonality() const { return Personality; }
    UFUNCTION(BlueprintCallable, Category="NIAR|Social") void SetSocialProfile(FText InName, ENIARSocialPersonality InPersonality);
protected:
    UPROPERTY(EditAnywhere, SaveGame, BlueprintReadOnly, Category="NIAR|Social") FText PublicDisplayName;
    UPROPERTY(EditAnywhere, SaveGame, BlueprintReadOnly, Category="NIAR|Social") ENIARSocialPersonality Personality = ENIARSocialPersonality::Friendly;
};
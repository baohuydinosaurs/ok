#pragma once
#include "CoreMinimal.h"
#include "Components/ActorComponent.h"
#include "NIAREmotionComponent.generated.h"

UENUM(BlueprintType)
enum class ENIAREmotion : uint8 { Neutral, Happy, Sad, Angry, Afraid, Surprised, Stressed, Relaxed };

DECLARE_DYNAMIC_MULTICAST_DELEGATE_TwoParams(FNIAREmotionChanged, ENIAREmotion, NewEmotion, float, Intensity);

UCLASS(ClassGroup=(NIAR), meta=(BlueprintSpawnableComponent))
class NIARMINE_API UNIAREmotionComponent : public UActorComponent
{
    GENERATED_BODY()
public:
    UFUNCTION(BlueprintCallable, Category="NIAR|Social") void SetEmotion(ENIAREmotion NewEmotion, float NewIntensity);
    UFUNCTION(BlueprintPure, Category="NIAR|Social") ENIAREmotion GetEmotion() const { return Emotion; }
    UFUNCTION(BlueprintPure, Category="NIAR|Social") float GetIntensity() const { return Intensity; }
    UPROPERTY(BlueprintAssignable, Category="NIAR|Social") FNIAREmotionChanged OnEmotionChanged;
protected:
    UPROPERTY(VisibleAnywhere, SaveGame, BlueprintReadOnly, Category="NIAR|Social") ENIAREmotion Emotion = ENIAREmotion::Neutral;
    UPROPERTY(VisibleAnywhere, SaveGame, BlueprintReadOnly, Category="NIAR|Social") float Intensity = 0.0f;
};
#include "NIAREmotionComponent.h"
void UNIAREmotionComponent::SetEmotion(ENIAREmotion NewEmotion, float NewIntensity)
{
    const float SafeIntensity = FMath::Clamp(FMath::IsFinite(NewIntensity) ? NewIntensity : 0.0f, 0.0f, 1.0f);
    if (Emotion == NewEmotion && FMath::IsNearlyEqual(Intensity, SafeIntensity)) return;
    Emotion = NewEmotion; Intensity = SafeIntensity;
    OnEmotionChanged.Broadcast(Emotion, Intensity);
}
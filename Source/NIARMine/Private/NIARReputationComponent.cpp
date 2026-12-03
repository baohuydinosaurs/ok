#include "NIARReputationComponent.h"

float UNIARReputationComponent::ModifyStanding(FName FactionId, float Delta)
{
    if (FactionId.IsNone() || !FMath::IsFinite(Delta)) return GetStanding(FactionId);
    float& Value = StandingByFaction.FindOrAdd(FactionId);
    Value = FMath::Clamp(Value + Delta, -100.0f, 100.0f);
    OnReputationChanged.Broadcast(FactionId, Value);
    return Value;
}

float UNIARReputationComponent::GetStanding(FName FactionId) const
{
    if (const float* Value = StandingByFaction.Find(FactionId)) return *Value;
    return 0.0f;
}
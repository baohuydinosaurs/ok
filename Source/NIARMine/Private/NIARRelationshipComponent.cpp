#include "NIARRelationshipComponent.h"
bool UNIARRelationshipComponent::SetRelationship(FGuid PersonId, ENIARRelationshipType Type, float AffinityDelta, float TrustDelta)
{
    if (!PersonId.IsValid() || !FMath::IsFinite(AffinityDelta) || !FMath::IsFinite(TrustDelta)) return false;
    FNIARRelationshipRecord& R = Relationships.FindOrAdd(PersonId);
    R.OtherPersonId = PersonId; R.Type = Type;
    R.Affinity = FMath::Clamp(R.Affinity + AffinityDelta, -100.0f, 100.0f);
    R.Trust = FMath::Clamp(R.Trust + TrustDelta, -100.0f, 100.0f);
    OnRelationshipChanged.Broadcast(PersonId, R);
    return true;
}
bool UNIARRelationshipComponent::GetRelationship(FGuid PersonId, FNIARRelationshipRecord& OutRecord) const
{
    if (const FNIARRelationshipRecord* R = Relationships.Find(PersonId)) { OutRecord = *R; return true; }
    return false;
}
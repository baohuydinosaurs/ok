#include "NIARFamilyComponent.h"
bool UNIARFamilyComponent::AddFamilyLink(FGuid RelativeId, ENIARFamilyRole Role)
{
    if (!RelativeId.IsValid()) return false;
    if (FamilyLinks.ContainsByPredicate([RelativeId](const FNIARFamilyLink& Link){ return Link.RelativeId == RelativeId; })) return false;
    FNIARFamilyLink& Link = FamilyLinks.AddDefaulted_GetRef(); Link.RelativeId = RelativeId; Link.Role = Role;
    return true;
}
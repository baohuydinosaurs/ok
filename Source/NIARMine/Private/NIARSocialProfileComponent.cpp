#include "NIARSocialProfileComponent.h"
void UNIARSocialProfileComponent::SetSocialProfile(FText InName, ENIARSocialPersonality InPersonality)
{
    PublicDisplayName = InName;
    Personality = InPersonality;
}
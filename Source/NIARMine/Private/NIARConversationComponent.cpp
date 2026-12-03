#include "NIARConversationComponent.h"
bool UNIARConversationComponent::BeginConversation(AActor* Partner)
{
    if (!IsValid(Partner) || Partner == GetOwner() || IsValid(ConversationPartner)) return false;
    ConversationPartner = Partner; OnConversationStateChanged.Broadcast(Partner, true); return true;
}
void UNIARConversationComponent::EndConversation()
{
    if (!IsValid(ConversationPartner)) { ConversationPartner = nullptr; return; }
    AActor* Previous = ConversationPartner; ConversationPartner = nullptr;
    OnConversationStateChanged.Broadcast(Previous, false);
}
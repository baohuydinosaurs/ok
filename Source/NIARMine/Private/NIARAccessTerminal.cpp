#include "NIARAccessTerminal.h"
#include "NIARAccessComponent.h"
#include "NIARInventoryComponent.h"

ANIARAccessTerminal::ANIARAccessTerminal()
{
    PrimaryActorTick.bCanEverTick = false;
}

bool ANIARAccessTerminal::CanActorUseTerminal(AActor* User) const
{
    if (!IsValid(User)) return false;
    const UNIARAccessComponent* Access = User->FindComponentByClass<UNIARAccessComponent>();
    if (!Access || !Access->CanAccess(RequiredClearance)) return false;
    if (!RequiredKeycardItemId.IsNone())
    {
        const UNIARInventoryComponent* Inventory = User->FindComponentByClass<UNIARInventoryComponent>();
        if (!Inventory || !Inventory->HasItem(RequiredKeycardItemId)) return false;
    }
    return true;
}

void ANIARAccessTerminal::Interact_Implementation(AActor* InteractingActor)
{
    if (CanActorUseTerminal(InteractingActor)) OnAccessGranted(InteractingActor);
    else OnAccessDenied(InteractingActor);
}

FText ANIARAccessTerminal::GetInteractionPrompt_Implementation() const
{
    return FText::FromString(TEXT("Use access terminal"));
}
#include "NIARGameMode.h"
#include "NIARPlayerCharacter.h"

ANIARGameMode::ANIARGameMode()
{
    DefaultPawnClass = ANIARPlayerCharacter::StaticClass();
}

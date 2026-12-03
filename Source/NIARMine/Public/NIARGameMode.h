#pragma once

#include "CoreMinimal.h"
#include "GameFramework/GameModeBase.h"
#include "NIARGameMode.generated.h"

/** Native entry point for the first playable Android slice. */
UCLASS()
class NIARMINE_API ANIARGameMode : public AGameModeBase
{
    GENERATED_BODY()

public:
    ANIARGameMode();
};

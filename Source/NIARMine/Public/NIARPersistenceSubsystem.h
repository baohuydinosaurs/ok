#pragma once

#include "CoreMinimal.h"
#include "Subsystems/GameInstanceSubsystem.h"
#include "NIARPersistenceSubsystem.generated.h"

/** Offline local save/load. No account, cloud, paid backend, or network dependency. */
UCLASS()
class NIARMINE_API UNIARPersistenceSubsystem : public UGameInstanceSubsystem
{
    GENERATED_BODY()

public:
    UFUNCTION(BlueprintCallable, Category="NIAR|Save")
    bool SaveCurrentGame();

    UFUNCTION(BlueprintCallable, Category="NIAR|Save")
    bool LoadCurrentGame();

    UFUNCTION(BlueprintPure, Category="NIAR|Save")
    bool HasSaveGame() const;

private:
    static const FString SaveSlotName;
    static constexpr int32 UserIndex = 0;
};

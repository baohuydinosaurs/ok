#include "NIARPersistenceSubsystem.h"
#include "NIARSaveGame.h"
#include "NIARWorldSubsystem.h"
#include "Kismet/GameplayStatics.h"
#include "GameFramework/Character.h"
#include "GameFramework/PlayerController.h"
#include "Engine/World.h"

const FString UNIARPersistenceSubsystem::SaveSlotName = TEXT("NIARMine_Main");

bool UNIARPersistenceSubsystem::SaveCurrentGame()
{
    UWorld* World = GetWorld();
    if (!World) return false;

    UNIARSaveGame* Save = Cast<UNIARSaveGame>(
        UGameplayStatics::CreateSaveGameObject(UNIARSaveGame::StaticClass()));
    if (!Save) return false;

    if (const UNIARWorldSubsystem* Clock = World->GetSubsystem<UNIARWorldSubsystem>())
    {
        Save->SimulationDay = Clock->GetDay();
        Save->SimulationHour = Clock->GetTimeOfDayHours();
    }

    if (APlayerController* PC = World->GetFirstPlayerController())
    {
        if (ACharacter* Character = Cast<ACharacter>(PC->GetPawn()))
        {
            Save->PlayerTransform = Character->GetActorTransform();
            Save->bHasPlayerTransform = true;
        }
    }

    return UGameplayStatics::SaveGameToSlot(Save, SaveSlotName, UserIndex);
}

bool UNIARPersistenceSubsystem::LoadCurrentGame()
{
    UWorld* World = GetWorld();
    if (!World || !UGameplayStatics::DoesSaveGameExist(SaveSlotName, UserIndex)) return false;

    UNIARSaveGame* Save = Cast<UNIARSaveGame>(
        UGameplayStatics::LoadGameFromSlot(SaveSlotName, UserIndex));
    if (!Save || Save->SchemaVersion != 1) return false;

    if (UNIARWorldSubsystem* Clock = World->GetSubsystem<UNIARWorldSubsystem>())
    {
        Clock->SetSimulationTime(Save->SimulationDay, Save->SimulationHour);
    }

    if (Save->bHasPlayerTransform)
    {
        if (APlayerController* PC = World->GetFirstPlayerController())
        {
            if (ACharacter* Character = Cast<ACharacter>(PC->GetPawn()))
            {
                Character->SetActorTransform(Save->PlayerTransform, false, nullptr, ETeleportType::TeleportPhysics);
            }
        }
    }

    return true;
}

bool UNIARPersistenceSubsystem::HasSaveGame() const
{
    return UGameplayStatics::DoesSaveGameExist(SaveSlotName, UserIndex);
}

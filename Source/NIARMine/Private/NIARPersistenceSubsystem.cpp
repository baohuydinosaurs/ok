#include "NIARPersistenceSubsystem.h"
#include "NIARSaveGame.h"
#include "NIARWorldSubsystem.h"
#include "NIARWeatherSubsystem.h"
#include "NIARNPCCharacter.h"
#include "NIARNPCNeedsComponent.h"
#include "Kismet/GameplayStatics.h"
#include "GameFramework/Character.h"
#include "GameFramework/PlayerController.h"
#include "Engine/World.h"
#include "EngineUtils.h"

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

    if (const UNIARWeatherSubsystem* Weather = World->GetSubsystem<UNIARWeatherSubsystem>())
    {
        Save->bHasWeatherState = true;
        Save->SavedWeatherState = Weather->GetWeatherState();
        Save->SavedWeatherIntensity = Weather->GetIntensity();
    }

    if (APlayerController* PC = World->GetFirstPlayerController())
    {
        if (ACharacter* Character = Cast<ACharacter>(PC->GetPawn()))
        {
            Save->PlayerTransform = Character->GetActorTransform();
            Save->bHasPlayerTransform = true;
        }
    }

    for (TActorIterator<ANIARNPCCharacter> It(World); It; ++It)
    {
        const ANIARNPCCharacter* NPC = *It;
        if (!NPC || !NPC->GetPersistentId().IsValid()) continue;

        FNIARNPCSaveRecord Record;
        Record.PersistentId = NPC->GetPersistentId();
        Record.DisplayName = NPC->GetDisplayName();
        Record.Age = NPC->GetAge();
        Record.HeightMeters = NPC->GetHeightMeters();
        Record.ActorTransform = NPC->GetActorTransform();

        if (const UNIARNPCNeedsComponent* Needs = NPC->GetNeedsComponent())
        {
            Record.Hunger = Needs->GetHunger();
            Record.Thirst = Needs->GetThirst();
            Record.Energy = Needs->GetEnergy();
            Record.Social = Needs->GetSocial();
            Record.Hygiene = Needs->GetHygiene();
        }
        Save->NPCRecords.Add(Record);
    }

    return UGameplayStatics::SaveGameToSlot(Save, SaveSlotName, UserIndex);
}

bool UNIARPersistenceSubsystem::LoadCurrentGame()
{
    UWorld* World = GetWorld();
    if (!World || !UGameplayStatics::DoesSaveGameExist(SaveSlotName, UserIndex)) return false;

    UNIARSaveGame* Save = Cast<UNIARSaveGame>(
        UGameplayStatics::LoadGameFromSlot(SaveSlotName, UserIndex));
    if (!Save || (Save->SchemaVersion != 1 && Save->SchemaVersion != 2 && Save->SchemaVersion != 3)) return false;

    if (UNIARWorldSubsystem* Clock = World->GetSubsystem<UNIARWorldSubsystem>())
    {
        Clock->SetSimulationTime(Save->SimulationDay, Save->SimulationHour);
    }

    if (Save->bHasWeatherState)
    {
        if (UNIARWeatherSubsystem* Weather = World->GetSubsystem<UNIARWeatherSubsystem>())
        {
            Weather->SetWeather(Save->SavedWeatherState, Save->SavedWeatherIntensity);
        }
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

    // Restore only already-present NPC actors. This does not spawn or respawn missing NPCs.
    for (const FNIARNPCSaveRecord& Record : Save->NPCRecords)
    {
        if (!Record.PersistentId.IsValid()) continue;

        for (TActorIterator<ANIARNPCCharacter> It(World); It; ++It)
        {
            ANIARNPCCharacter* NPC = *It;
            if (!NPC || NPC->GetPersistentId() != Record.PersistentId) continue;

            NPC->SetIdentity(Record.DisplayName, Record.Age, Record.HeightMeters);
            NPC->SetActorTransform(Record.ActorTransform, false, nullptr, ETeleportType::TeleportPhysics);

            if (UNIARNPCNeedsComponent* Needs = NPC->GetNeedsComponent())
            {
                Needs->SetNeeds(Record.Hunger, Record.Thirst, Record.Energy, Record.Social, Record.Hygiene);
            }
            break;
        }
    }

    return true;
}

bool UNIARPersistenceSubsystem::HasSaveGame() const
{
    return UGameplayStatics::DoesSaveGameExist(SaveSlotName, UserIndex);
}

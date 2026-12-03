#include "NIARNPCNeedsComponent.h"
#include "NIARWorldSubsystem.h"
#include "NIARNPCScheduleComponent.h"
#include "NIARNPCCharacter.h"
#include "Engine/World.h"

UNIARNPCNeedsComponent::UNIARNPCNeedsComponent()
{
    PrimaryComponentTick.bCanEverTick = false;
}

void UNIARNPCNeedsComponent::BeginPlay()
{
    Super::BeginPlay();

    if (UWorld* World = GetWorld())
    {
        if (UNIARWorldSubsystem* Clock = World->GetSubsystem<UNIARWorldSubsystem>())
        {
            LastObservedHour = Clock->GetTimeOfDayHours();
            Clock->OnMinuteAdvanced.AddUObject(this, &UNIARNPCNeedsComponent::HandleMinuteAdvanced);
        }
    }
}

void UNIARNPCNeedsComponent::EndPlay(const EEndPlayReason::Type EndPlayReason)
{
    if (UWorld* World = GetWorld())
    {
        if (UNIARWorldSubsystem* Clock = World->GetSubsystem<UNIARWorldSubsystem>())
        {
            Clock->OnMinuteAdvanced.RemoveAll(this);
        }
    }
    Super::EndPlay(EndPlayReason);
}

void UNIARNPCNeedsComponent::HandleMinuteAdvanced(float HourOfDay)
{
    if (LastObservedHour < 0.0f)
    {
        LastObservedHour = HourOfDay;
        return;
    }

    float SimulatedHours = HourOfDay - LastObservedHour;
    if (SimulatedHours < 0.0f) SimulatedHours += 24.0f;
    LastObservedHour = HourOfDay;
    if (SimulatedHours <= 0.0f || SimulatedHours > 2.0f) return;

    // Rates are per simulated hour. Recovery is action-driven, not automatic.
    Hunger -= 4.0f * SimulatedHours;
    Thirst -= 6.0f * SimulatedHours;
    Energy -= 2.5f * SimulatedHours;
    Social -= 1.5f * SimulatedHours;
    Hygiene -= 1.0f * SimulatedHours;

    if (const ANIARNPCCharacter* NPC = Cast<ANIARNPCCharacter>(GetOwner()))
    {
        if (const UNIARNPCScheduleComponent* Schedule = NPC->GetScheduleComponent())
        {
            switch (Schedule->GetCurrentActivity())
            {
                case ENIARNPCActivity::Sleeping:
                    Energy += 8.0f * SimulatedHours;
                    break;
                case ENIARNPCActivity::Eating:
                    Hunger += 12.0f * SimulatedHours;
                    Thirst += 2.0f * SimulatedHours;
                    break;
                case ENIARNPCActivity::Socializing:
                    Social += 8.0f * SimulatedHours;
                    break;
                case ENIARNPCActivity::Exercising:
                    Energy -= 2.0f * SimulatedHours;
                    Thirst -= 2.0f * SimulatedHours;
                    break;
                default:
                    break;
            }
        }
    }

    ClampNeeds();
    OnNeedsChanged.Broadcast();
    OnNeedsChangedNative.Broadcast();
}

void UNIARNPCNeedsComponent::SetNeeds(float NewHunger, float NewThirst, float NewEnergy,
    float NewSocial, float NewHygiene)
{
    Hunger = NewHunger;
    Thirst = NewThirst;
    Energy = NewEnergy;
    Social = NewSocial;
    Hygiene = NewHygiene;
    ClampNeeds();
    OnNeedsChanged.Broadcast();
    OnNeedsChangedNative.Broadcast();
}

void UNIARNPCNeedsComponent::ApplyNeedRecovery(float HungerRecovery, float ThirstRecovery,
    float EnergyRecovery, float SocialRecovery, float HygieneRecovery)
{
    Hunger += HungerRecovery;
    Thirst += ThirstRecovery;
    Energy += EnergyRecovery;
    Social += SocialRecovery;
    Hygiene += HygieneRecovery;
    ClampNeeds();
    OnNeedsChanged.Broadcast();
    OnNeedsChangedNative.Broadcast();
}

void UNIARNPCNeedsComponent::ClampNeeds()
{
    Hunger = FMath::Clamp(Hunger, 0.0f, 100.0f);
    Thirst = FMath::Clamp(Thirst, 0.0f, 100.0f);
    Energy = FMath::Clamp(Energy, 0.0f, 100.0f);
    Social = FMath::Clamp(Social, 0.0f, 100.0f);
    Hygiene = FMath::Clamp(Hygiene, 0.0f, 100.0f);
}

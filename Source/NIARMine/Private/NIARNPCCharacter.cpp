#include "NIARNPCCharacter.h"
#include "NIARNPCScheduleComponent.h"
#include "NIARNPCNeedsComponent.h"
#include "NIARNPCNavigationComponent.h"
#include "NIAREmployeeComponent.h"
#include "NIARSocialProfileComponent.h"
#include "NIARRelationshipComponent.h"
#include "NIARMemoryComponent.h"
#include "NIAREmotionComponent.h"
#include "NIARHabitComponent.h"
#include "NIARFamilyComponent.h"
#include "NIARConversationComponent.h"
#include "AIController.h"
#include "Components/CapsuleComponent.h"

ANIARNPCCharacter::ANIARNPCCharacter()
{
    PrimaryActorTick.bCanEverTick = false;
    AIControllerClass = AAIController::StaticClass();
    AutoPossessAI = EAutoPossessAI::PlacedInWorldOrSpawned;
    ScheduleComponent = CreateDefaultSubobject<UNIARNPCScheduleComponent>(TEXT("ScheduleComponent"));
    NeedsComponent = CreateDefaultSubobject<UNIARNPCNeedsComponent>(TEXT("NeedsComponent"));
    NavigationComponent = CreateDefaultSubobject<UNIARNPCNavigationComponent>(TEXT("NavigationComponent"));
    EmployeeComponent = CreateDefaultSubobject<UNIAREmployeeComponent>(TEXT("EmployeeComponent"));
    SocialProfileComponent = CreateDefaultSubobject<UNIARSocialProfileComponent>(TEXT("SocialProfileComponent"));
    RelationshipComponent = CreateDefaultSubobject<UNIARRelationshipComponent>(TEXT("RelationshipComponent"));
    MemoryComponent = CreateDefaultSubobject<UNIARMemoryComponent>(TEXT("MemoryComponent"));
    EmotionComponent = CreateDefaultSubobject<UNIAREmotionComponent>(TEXT("EmotionComponent"));
    HabitComponent = CreateDefaultSubobject<UNIARHabitComponent>(TEXT("HabitComponent"));
    FamilyComponent = CreateDefaultSubobject<UNIARFamilyComponent>(TEXT("FamilyComponent"));
    ConversationComponent = CreateDefaultSubobject<UNIARConversationComponent>(TEXT("ConversationComponent"));
    PersistentId = FGuid::NewGuid();
}

void ANIARNPCCharacter::OnConstruction(const FTransform& Transform)
{
    Super::OnConstruction(Transform);
    ApplyValidatedIdentity();
}

void ANIARNPCCharacter::BeginPlay()
{
    Super::BeginPlay();
    ApplyValidatedIdentity();
}

void ANIARNPCCharacter::SetIdentity(FText NewDisplayName, int32 NewAge, float NewHeightMeters)
{
    DisplayName = NewDisplayName;
    Age = NewAge;
    HeightMeters = NewHeightMeters;
    ApplyValidatedIdentity();
}

void ANIARNPCCharacter::ApplyValidatedIdentity()
{
    Age = FMath::Clamp(Age, 25, 50);
    HeightMeters = FMath::Clamp(HeightMeters, 1.681f, 2.5f);

    if (UCapsuleComponent* Capsule = GetCapsuleComponent())
    {
        Capsule->SetCapsuleHalfHeight(HeightMeters * 50.0f, true);
    }
}

void ANIARNPCCharacter::SetPersistentId(FGuid NewId)
{
    if (NewId.IsValid())
    {
        PersistentId = NewId;
    }
}

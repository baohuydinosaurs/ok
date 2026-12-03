#include "NIARSlidingDoor.h"
#include "Components/StaticMeshComponent.h"
#include "UObject/ConstructorHelpers.h"

ANIARSlidingDoor::ANIARSlidingDoor()
{
    PrimaryActorTick.bCanEverTick = true;

    DoorMesh = CreateDefaultSubobject<UStaticMeshComponent>(TEXT("DoorMesh"));
    SetRootComponent(DoorMesh);
    DoorMesh->SetCollisionProfileName(TEXT("BlockAll"));
    DoorMesh->SetMobility(EComponentMobility::Movable);

    static ConstructorHelpers::FObjectFinder<UStaticMesh> CubeMesh(TEXT("/Engine/BasicShapes/Cube.Cube"));
    if (CubeMesh.Succeeded())
    {
        DoorMesh->SetStaticMesh(CubeMesh.Object);
        DoorMesh->SetRelativeScale3D(FVector(0.12f, 1.0f, 2.2f));
    }
}

void ANIARSlidingDoor::BeginPlay()
{
    Super::BeginPlay();
    ClosedLocation = GetActorLocation();
    OpenLocation = ClosedLocation + GetActorRightVector() * SlideDistance;
}

void ANIARSlidingDoor::Tick(float DeltaSeconds)
{
    Super::Tick(DeltaSeconds);
    const FVector Target = bIsOpen ? OpenLocation : ClosedLocation;
    const FVector NewLocation = FMath::VInterpTo(GetActorLocation(), Target, DeltaSeconds, SlideSpeed);
    SetActorLocation(NewLocation);
}

void ANIARSlidingDoor::Interact_Implementation(AActor* InteractingActor)
{
    bIsOpen = !bIsOpen;
}

FText ANIARSlidingDoor::GetInteractionPrompt_Implementation() const
{
    return bIsOpen ? FText::FromString(TEXT("Close")) : FText::FromString(TEXT("Open"));
}

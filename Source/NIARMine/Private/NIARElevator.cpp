#include "NIARElevator.h"
#include "NIARAccessComponent.h"
#include "Components/SceneComponent.h"
#include "Components/StaticMeshComponent.h"
#include "GameFramework/Actor.h"
#include "UObject/ConstructorHelpers.h"

ANIARElevator::ANIARElevator()
{
    PrimaryActorTick.bCanEverTick = true;

    CabinRoot = CreateDefaultSubobject<USceneComponent>(TEXT("CabinRoot"));
    SetRootComponent(CabinRoot);

    CabinMesh = CreateDefaultSubobject<UStaticMeshComponent>(TEXT("CabinMesh"));
    CabinMesh->SetupAttachment(CabinRoot);
    CabinMesh->SetCollisionProfileName(TEXT("BlockAll"));
    CabinMesh->SetMobility(EComponentMobility::Movable);

    static ConstructorHelpers::FObjectFinder<UStaticMesh> CubeMesh(TEXT("/Engine/BasicShapes/Cube.Cube"));
    if (CubeMesh.Succeeded())
    {
        CabinMesh->SetStaticMesh(CubeMesh.Object);
        CabinMesh->SetRelativeScale3D(FVector(2.2f, 2.2f, 0.12f));
    }
}

void ANIARElevator::BeginPlay()
{
    Super::BeginPlay();
    CabinClosedLocation = GetActorLocation();
    if (ServedFloors.Num() > 0)
    {
        const UNIARFloorDefinition* NearestFloor = ServedFloors[0];
        float BestDistance = TNumericLimits<float>::Max();
        for (const UNIARFloorDefinition* Floor : ServedFloors)
        {
            if (!Floor) continue;
            const float Distance = FMath::Abs(Floor->WorldHeight - GetActorLocation().Z);
            if (Distance < BestDistance)
            {
                BestDistance = Distance;
                NearestFloor = Floor;
            }
        }
        if (NearestFloor)
        {
            CurrentFloor = NearestFloor->FloorNumber;
            TargetFloor = CurrentFloor;
        }
    }
}

const UNIARFloorDefinition* ANIARElevator::FindFloor(int32 FloorNumber) const
{
    for (const UNIARFloorDefinition* Floor : ServedFloors)
    {
        if (Floor && Floor->FloorNumber == FloorNumber) return Floor;
    }
    return nullptr;
}

bool ANIARElevator::RequestFloor(int32 FloorNumber, AActor* Requester)
{
    const UNIARFloorDefinition* Destination = FindFloor(FloorNumber);
    if (!Destination || !Requester) return false;

    const UNIARAccessComponent* Access = Requester->FindComponentByClass<UNIARAccessComponent>();
    const int32 Clearance = Access ? Access->GetClearanceLevel() : 0;
    if (Clearance < Destination->RequiredClearance)
    {
        State = ENIARElevatorState::AccessDenied;
        return false;
    }

    TargetFloor = FloorNumber;
    DoorDwellRemaining = 0.0f;
    State = (CurrentFloor == TargetFloor)
        ? ENIARElevatorState::DoorsOpen
        : ENIARElevatorState::DoorsClosing;
    return true;
}

void ANIARElevator::BeginDoorDwell()
{
    State = ENIARElevatorState::DoorsOpen;
    DoorDwellRemaining = DoorDwellSeconds;
}

void ANIARElevator::Tick(float DeltaSeconds)
{
    Super::Tick(DeltaSeconds);

    if (State == ENIARElevatorState::AccessDenied)
    {
        State = ENIARElevatorState::Idle;
        return;
    }

    if (State == ENIARElevatorState::DoorsClosing)
    {
        State = ENIARElevatorState::Moving;
    }

    if (State == ENIARElevatorState::Moving)
    {
        const UNIARFloorDefinition* Destination = FindFloor(TargetFloor);
        if (!Destination)
        {
            State = ENIARElevatorState::Idle;
            return;
        }

        FVector Next = GetActorLocation();
        Next.Z = FMath::FInterpConstantTo(Next.Z, Destination->WorldHeight, DeltaSeconds, TravelSpeed);
        SetActorLocation(Next);

        if (FMath::Abs(Next.Z - Destination->WorldHeight) <= FloorArrivalTolerance)
        {
            Next.Z = Destination->WorldHeight;
            SetActorLocation(Next);
            CurrentFloor = TargetFloor;
            BeginDoorDwell();
        }
        return;
    }

    if (State == ENIARElevatorState::DoorsOpen)
    {
        DoorDwellRemaining -= DeltaSeconds;
        if (DoorDwellRemaining <= 0.0f)
        {
            State = ENIARElevatorState::Idle;
        }
    }
}

FText ANIARElevator::GetStatusText() const
{
    switch (State)
    {
        case ENIARElevatorState::DoorsOpening: return FText::FromString(TEXT("Opening"));
        case ENIARElevatorState::DoorsOpen: return FText::FromString(TEXT("Doors Open"));
        case ENIARElevatorState::DoorsClosing: return FText::FromString(TEXT("Closing"));
        case ENIARElevatorState::Moving: return FText::FromString(TEXT("Moving"));
        case ENIARElevatorState::AccessDenied: return FText::FromString(TEXT("Access Denied"));
        default: return FText::FromString(TEXT("Idle"));
    }
}

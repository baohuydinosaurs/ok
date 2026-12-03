#include "NIARElevator.h"
#include "NIARAccessComponent.h"
#include "Components/SceneComponent.h"

ANIARElevator::ANIARElevator()
{
    PrimaryActorTick.bCanEverTick = true;
    CabinRoot = CreateDefaultSubobject<USceneComponent>(TEXT("CabinRoot"));
    SetRootComponent(CabinRoot);
}

void ANIARElevator::BeginPlay()
{
    Super::BeginPlay();

    const UNIARFloorDefinition* NearestFloor = nullptr;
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

const UNIARFloorDefinition* ANIARElevator::FindFloor(int32 FloorNumber) const
{
    for (const UNIARFloorDefinition* Floor : ServedFloors)
    {
        if (Floor && Floor->FloorNumber == FloorNumber) return Floor;
    }
    return nullptr;
}

void ANIARElevator::SetState(ENIARElevatorState NewState)
{
    if (State == NewState) return;
    State = NewState;
    OnStateChanged.Broadcast(State);
}

void ANIARElevator::StartDoorOpening()
{
    SetState(ENIARElevatorState::DoorsOpening);
    StateTimeRemaining = DoorTransitionSeconds;
}

void ANIARElevator::StartDoorClosing()
{
    SetState(ENIARElevatorState::DoorsClosing);
    StateTimeRemaining = DoorTransitionSeconds;
}

bool ANIARElevator::RequestFloor(int32 FloorNumber, AActor* Requester)
{
    const UNIARFloorDefinition* Destination = FindFloor(FloorNumber);
    if (!Destination || !Requester) return false;

    const UNIARAccessComponent* Access = Requester->FindComponentByClass<UNIARAccessComponent>();
    const int32 Clearance = Access ? Access->GetClearanceLevel() : 0;
    if (Clearance < Destination->RequiredClearance)
    {
        SetState(ENIARElevatorState::AccessDenied);
        StateTimeRemaining = 1.0f;
        return false;
    }

    TargetFloor = FloorNumber;
    if (CurrentFloor == TargetFloor)
    {
        StartDoorOpening();
    }
    else
    {
        StartDoorClosing();
    }
    return true;
}

void ANIARElevator::Tick(float DeltaSeconds)
{
    Super::Tick(DeltaSeconds);

    switch (State)
    {
        case ENIARElevatorState::AccessDenied:
            StateTimeRemaining -= DeltaSeconds;
            if (StateTimeRemaining <= 0.0f) SetState(ENIARElevatorState::Idle);
            break;

        case ENIARElevatorState::DoorsOpening:
            StateTimeRemaining -= DeltaSeconds;
            if (StateTimeRemaining <= 0.0f)
            {
                SetState(ENIARElevatorState::DoorsOpen);
                StateTimeRemaining = DoorDwellSeconds;
            }
            break;

        case ENIARElevatorState::DoorsOpen:
            StateTimeRemaining -= DeltaSeconds;
            if (StateTimeRemaining <= 0.0f) StartDoorClosing();
            break;

        case ENIARElevatorState::DoorsClosing:
            StateTimeRemaining -= DeltaSeconds;
            if (StateTimeRemaining <= 0.0f)
            {
                if (CurrentFloor == TargetFloor) SetState(ENIARElevatorState::Idle);
                else SetState(ENIARElevatorState::Moving);
            }
            break;

        case ENIARElevatorState::Moving:
        {
            const UNIARFloorDefinition* Destination = FindFloor(TargetFloor);
            if (!Destination)
            {
                SetState(ENIARElevatorState::Idle);
                break;
            }

            FVector NextLocation = GetActorLocation();
            NextLocation.Z = FMath::FInterpConstantTo(
                NextLocation.Z, Destination->WorldHeight, DeltaSeconds, TravelSpeed);
            SetActorLocation(NextLocation);

            if (FMath::Abs(NextLocation.Z - Destination->WorldHeight) <= FloorArrivalTolerance)
            {
                NextLocation.Z = Destination->WorldHeight;
                SetActorLocation(NextLocation);
                const int32 PreviousFloor = CurrentFloor;
                CurrentFloor = TargetFloor;
                OnFloorArrived.Broadcast(PreviousFloor, CurrentFloor);
                StartDoorOpening();
            }
            break;
        }

        default:
            break;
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

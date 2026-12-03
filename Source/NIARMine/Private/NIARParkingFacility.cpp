#include "NIARParkingFacility.h"

#include "Components/BoxComponent.h"
#include "Components/HierarchicalInstancedStaticMeshComponent.h"
#include "Components/SplineComponent.h"
#include "Engine/StaticMesh.h"

const FName ANIARParkingFacility::GeneratedTag(TEXT("NIAR_GeneratedParking"));

ANIARParkingFacility::ANIARParkingFacility()
{
    PrimaryActorTick.bCanEverTick = false;
    ParkingRowSpline = CreateDefaultSubobject<USplineComponent>(TEXT("ParkingRowSpline"));
    SetRootComponent(ParkingRowSpline);
    ParkingRowSpline->SetMobility(EComponentMobility::Static);
    ParkingRowSpline->AddSplinePoint(FVector(-1600.f, 0.f, 0.f), ESplineCoordinateSpace::Local, false);
    ParkingRowSpline->AddSplinePoint(FVector(1600.f, 0.f, 0.f), ESplineCoordinateSpace::Local, false);
    ParkingRowSpline->UpdateSpline();
}

void ANIARParkingFacility::OnConstruction(const FTransform& Transform)
{
    Super::OnConstruction(Transform);
    RebuildParkingSlots();
}

void ANIARParkingFacility::BeginPlay()
{
    Super::BeginPlay();
    RebuildParkingSlots();
}

void ANIARParkingFacility::ClearGeneratedComponents()
{
    TArray<UBoxComponent*> Boxes;
    GetComponents<UBoxComponent>(Boxes);
    for (UBoxComponent* Box : Boxes)
    {
        if (Box && Box->ComponentHasTag(GeneratedTag))
        {
            Box->OnComponentBeginOverlap.RemoveDynamic(this, &ANIARParkingFacility::HandleSlotBeginOverlap);
            Box->OnComponentEndOverlap.RemoveDynamic(this, &ANIARParkingFacility::HandleSlotEndOverlap);
            RemoveInstanceComponent(Box);
            Box->DestroyComponent();
        }
    }

    TArray<UHierarchicalInstancedStaticMeshComponent*> Meshes;
    GetComponents<UHierarchicalInstancedStaticMeshComponent>(Meshes);
    for (UHierarchicalInstancedStaticMeshComponent* Mesh : Meshes)
    {
        if (Mesh && Mesh->ComponentHasTag(GeneratedTag))
        {
            RemoveInstanceComponent(Mesh);
            Mesh->DestroyComponent();
        }
    }
    SlotTriggers.Reset();
    SlotOccupants.Reset();
}

int32 ANIARParkingFacility::FindSlotIndex(const UPrimitiveComponent* Component) const
{
    for (int32 Index = 0; Index < SlotTriggers.Num(); ++Index)
    {
        if (SlotTriggers[Index] == Component)
        {
            return Index;
        }
    }
    return INDEX_NONE;
}

void ANIARParkingFacility::RebuildParkingSlots()
{
    if (!ParkingRowSpline)
    {
        return;
    }

    ClearGeneratedComponents();
    const float SafeSpacing = FMath::Max(200.f, SlotSpacing);
    const int32 GeometricCapacity = FMath::Max(0, FMath::FloorToInt(ParkingRowSpline->GetSplineLength() / SafeSpacing));
    const int32 SafeCount = FMath::Min(FMath::Clamp(SlotCount, 0, 500), GeometricCapacity);

    UHierarchicalInstancedStaticMeshComponent* Markings = nullptr;
    if (bGenerateBayMarkings && BayMarkingMesh)
    {
        Markings = NewObject<UHierarchicalInstancedStaticMeshComponent>(this, TEXT("GeneratedBayMarkings"));
        Markings->CreationMethod = EComponentCreationMethod::Instance;
        Markings->ComponentTags.Add(GeneratedTag);
        Markings->SetMobility(EComponentMobility::Static);
        Markings->SetupAttachment(ParkingRowSpline);
        Markings->SetStaticMesh(BayMarkingMesh);
        Markings->SetCollisionEnabled(ECollisionEnabled::NoCollision);
        AddInstanceComponent(Markings);
        Markings->RegisterComponent();
    }

    for (int32 Index = 0; Index < SafeCount; ++Index)
    {
        const float Distance = (static_cast<float>(Index) + 0.5f) * SafeSpacing;
        const float ClampedDistance = FMath::Clamp(Distance, 0.f, ParkingRowSpline->GetSplineLength());
        const FVector Centre = ParkingRowSpline->GetLocationAtDistanceAlongSpline(ClampedDistance, ESplineCoordinateSpace::Local);
        const FVector Right = ParkingRowSpline->GetRightVectorAtDistanceAlongSpline(ClampedDistance, ESplineCoordinateSpace::Local);
        const FVector Position = Centre + Right * RowOffset;
        const FRotator Rotation = ParkingRowSpline->GetRotationAtDistanceAlongSpline(ClampedDistance, ESplineCoordinateSpace::Local);

        UBoxComponent* Trigger = NewObject<UBoxComponent>(this, MakeUniqueObjectName(this, UBoxComponent::StaticClass(), FName(*FString::Printf(TEXT("ParkingSlot_%03d"), Index))));
        Trigger->CreationMethod = EComponentCreationMethod::Instance;
        Trigger->ComponentTags.Add(GeneratedTag);
        Trigger->SetupAttachment(ParkingRowSpline);
        Trigger->SetBoxExtent(FVector(FMath::Max(100.f, SlotDepth * 0.5f), FMath::Max(50.f, SlotWidth * 0.5f), 100.f));
        Trigger->SetRelativeLocation(Position);
        Trigger->SetRelativeRotation(Rotation);
        Trigger->SetCollisionEnabled(ECollisionEnabled::QueryOnly);
        Trigger->SetCollisionObjectType(ECC_WorldDynamic);
        Trigger->SetCollisionResponseToAllChannels(ECR_Ignore);
        Trigger->SetCollisionResponseToChannel(ECC_Pawn, ECR_Overlap);
        Trigger->SetCollisionResponseToChannel(ECC_Vehicle, ECR_Overlap);
        Trigger->SetGenerateOverlapEvents(true);
        AddInstanceComponent(Trigger);
        Trigger->OnComponentBeginOverlap.AddDynamic(this, &ANIARParkingFacility::HandleSlotBeginOverlap);
        Trigger->OnComponentEndOverlap.AddDynamic(this, &ANIARParkingFacility::HandleSlotEndOverlap);
        Trigger->RegisterComponent();

        SlotTriggers.Add(Trigger);
        SlotOccupants.Add(nullptr);

        if (Markings)
        {
            const FTransform SlotTransform(Rotation, Position, FVector(1.f));
            Markings->AddInstance(SlotTransform, false);
        }
    }

    if (Markings)
    {
        Markings->BuildTreeIfOutdated(true, true);
    }
}

void ANIARParkingFacility::HandleSlotBeginOverlap(UPrimitiveComponent* OverlappedComponent, AActor* OtherActor,
    UPrimitiveComponent* OtherComp, int32 OtherBodyIndex, bool bFromSweep, const FHitResult& SweepResult)
{
    if (!OtherActor || OtherActor == this || VehicleActorTag.IsNone() || !OtherActor->ActorHasTag(VehicleActorTag))
    {
        return;
    }
    const int32 Index = FindSlotIndex(OverlappedComponent);
    if (Index == INDEX_NONE || !SlotOccupants.IsValidIndex(Index) || SlotOccupants[Index] == OtherActor)
    {
        return;
    }
    if (!SlotOccupants[Index])
    {
        SlotOccupants[Index] = OtherActor;
        OnParkingSlotChanged.Broadcast(Index, OtherActor, true);
    }
}

void ANIARParkingFacility::HandleSlotEndOverlap(UPrimitiveComponent* OverlappedComponent, AActor* OtherActor,
    UPrimitiveComponent* OtherComp, int32 OtherBodyIndex)
{
    const int32 Index = FindSlotIndex(OverlappedComponent);
    if (Index == INDEX_NONE || !SlotOccupants.IsValidIndex(Index) || SlotOccupants[Index] != OtherActor)
    {
        return;
    }
    SlotOccupants[Index] = nullptr;
    OnParkingSlotChanged.Broadcast(Index, OtherActor, false);
}

int32 ANIARParkingFacility::GetOccupiedSlotCount() const
{
    int32 Count = 0;
    for (const TObjectPtr<AActor>& Occupant : SlotOccupants)
    {
        if (Occupant)
        {
            ++Count;
        }
    }
    return Count;
}

int32 ANIARParkingFacility::GetAvailableSlotCount() const
{
    return FMath::Max(0, SlotOccupants.Num() - GetOccupiedSlotCount());
}

AActor* ANIARParkingFacility::GetSlotOccupant(int32 SlotIndex) const
{
    return SlotOccupants.IsValidIndex(SlotIndex) ? SlotOccupants[SlotIndex].Get() : nullptr;
}

#include "NIARWorldZone.h"

#include "Components/BoxComponent.h"
#include "Components/PrimitiveComponent.h"
#include "Engine/World.h"
#include "GameFramework/Pawn.h"
#include "Materials/MaterialInterface.h"

ANIARWorldZone::ANIARWorldZone()
{
    PrimaryActorTick.bCanEverTick = false;

    ZoneBounds = CreateDefaultSubobject<UBoxComponent>(TEXT("ZoneBounds"));
    SetRootComponent(ZoneBounds);
    ZoneBounds->SetBoxExtent(FVector(2000.f, 2000.f, 800.f));
    ZoneBounds->SetCollisionEnabled(ECollisionEnabled::QueryOnly);
    ZoneBounds->SetCollisionObjectType(ECC_WorldDynamic);
    ZoneBounds->SetCollisionResponseToAllChannels(ECR_Ignore);
    ZoneBounds->SetCollisionResponseToChannel(ECC_Pawn, ECR_Overlap);
    ZoneBounds->SetGenerateOverlapEvents(true);
}

void ANIARWorldZone::BeginPlay()
{
    Super::BeginPlay();

    if (ZoneBounds)
    {
        ZoneBounds->OnComponentBeginOverlap.AddDynamic(this, &ANIARWorldZone::HandleZoneBeginOverlap);
        ZoneBounds->OnComponentEndOverlap.AddDynamic(this, &ANIARWorldZone::HandleZoneEndOverlap);
    }
}

void ANIARWorldZone::HandleZoneBeginOverlap(UPrimitiveComponent* OverlappedComponent, AActor* OtherActor,
    UPrimitiveComponent* OtherComp, int32 OtherBodyIndex, bool bFromSweep, const FHitResult& SweepResult)
{
    if (OtherActor && OtherActor->IsA<APawn>() && OtherActor->GetInstigatorController() &&
        OtherActor->GetInstigatorController()->IsPlayerController())
    {
        OnPlayerEnteredZone(OtherActor);
    }
}

void ANIARWorldZone::HandleZoneEndOverlap(UPrimitiveComponent* OverlappedComponent, AActor* OtherActor,
    UPrimitiveComponent* OtherComp, int32 OtherBodyIndex)
{
    if (OtherActor && OtherActor->IsA<APawn>() && OtherActor->GetInstigatorController() &&
        OtherActor->GetInstigatorController()->IsPlayerController())
    {
        OnPlayerExitedZone(OtherActor);
    }
}

bool ANIARWorldZone::IsOutdoorZone() const
{
    return ZoneType == ENIARWorldZoneType::Campus ||
        ZoneType == ENIARWorldZoneType::CityStreet ||
        ZoneType == ENIARWorldZoneType::ResidentialDistrict ||
        ZoneType == ENIARWorldZoneType::Sanctuary;
}

int32 ANIARWorldZone::CountAssignedMeshes(const TArray<TSoftObjectPtr<UStaticMesh>>& Meshes)
{
    int32 Count = 0;
    for (const TSoftObjectPtr<UStaticMesh>& Mesh : Meshes)
    {
        if (!Mesh.IsNull())
        {
            ++Count;
        }
    }
    return Count;
}

void ANIARWorldZone::AddMinimumIssue(const TCHAR* Label, int32 Actual, int32 Required,
    TArray<FText>& OutIssues) const
{
    if (Actual < Required)
    {
        OutIssues.Add(FText::Format(
            NSLOCTEXT("NIARMine", "WorldZoneMissingArt", "{0}: assigned {1}, minimum required {2}."),
            FText::FromString(Label), FText::AsNumber(Actual), FText::AsNumber(Required)));
    }
}

bool ANIARWorldZone::ValidateArtReadiness(TArray<FText>& OutIssues) const
{
    OutIssues.Reset();

    const int32 ArchitectureCount = CountAssignedMeshes(ArchitectureMeshes);
    const int32 InteriorCount = CountAssignedMeshes(InteriorMeshes);
    const int32 PropCount = CountAssignedMeshes(PropMeshes);
    const int32 FoliageCount = CountAssignedMeshes(FoliageMeshes);

    AddMinimumIssue(TEXT("Architecture meshes"), ArchitectureCount, 3, OutIssues);
    AddMinimumIssue(TEXT("Prop meshes"), PropCount, 5, OutIssues);

    int32 MaterialCount = 0;
    for (const TSoftObjectPtr<UMaterialInterface>& Material : SurfaceMaterials)
    {
        if (!Material.IsNull())
        {
            ++MaterialCount;
        }
    }
    AddMinimumIssue(TEXT("Surface materials"), MaterialCount, 3, OutIssues);

    if (IsOutdoorZone())
    {
        AddMinimumIssue(TEXT("Foliage meshes"), FoliageCount, 3, OutIssues);
    }

    if (bRequiresDetailedInterior || ZoneType == ENIARWorldZoneType::TowerInterior ||
        ZoneType == ENIARWorldZoneType::CommercialInterior)
    {
        AddMinimumIssue(TEXT("Interior meshes"), InteriorCount, 3, OutIssues);
    }

    if (!LightingRig)
    {
        OutIssues.Add(NSLOCTEXT("NIARMine", "WorldZoneMissingLighting", "Lighting rig is not assigned."));
    }

    if (!HeroLandmark)
    {
        OutIssues.Add(NSLOCTEXT("NIARMine", "WorldZoneMissingLandmark", "Hero landmark is not assigned."));
    }

    if (bInteriorMustBeVisibleThroughGlazing && InteriorCount < 3)
    {
        OutIssues.Add(NSLOCTEXT("NIARMine", "WorldZoneGlazingInterior", "Glazing visibility is required, but the zone has fewer than three interior mesh references."));
    }

    return OutIssues.Num() == 0;
}

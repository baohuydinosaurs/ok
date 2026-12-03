#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "NIARWorldZone.generated.h"

class UBoxComponent;
class UPrimitiveComponent;
class UMaterialInterface;
class UStaticMesh;

/** Every major playable world district gets an explicit art/streaming authoring record. */
UENUM(BlueprintType)
enum class ENIARWorldZoneType : uint8
{
    TowerInterior,
    Campus,
    CityStreet,
    CommercialInterior,
    ResidentialDistrict,
    PublicService,
    Sanctuary
};

UENUM(BlueprintType)
enum class ENIARWorldArtTier : uint8
{
    Hero,
    High,
    Standard
};

UCLASS(Blueprintable)
class NIARMINE_API ANIARWorldZone : public AActor
{
    GENERATED_BODY()

public:
    ANIARWorldZone();

    /** Editor-callable checklist. This validates assigned art references, not visual quality itself. */
    UFUNCTION(BlueprintCallable, CallInEditor, Category="NIAR|World Art")
    bool ValidateArtReadiness(TArray<FText>& OutIssues) const;

    UFUNCTION(BlueprintPure, Category="NIAR|World Art")
    bool IsOutdoorZone() const;

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|World Art")
    TObjectPtr<UBoxComponent> ZoneBounds;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|World Art")
    ENIARWorldZoneType ZoneType = ENIARWorldZoneType::Campus;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|World Art")
    ENIARWorldArtTier ArtTier = ENIARWorldArtTier::High;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|World Art")
    bool bPlayerAccessible = true;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|World Art")
    bool bRequiresDetailedInterior = false;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|World Art")
    bool bInteriorMustBeVisibleThroughGlazing = false;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|World Art")
    TObjectPtr<AActor> LightingRig = nullptr;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|World Art")
    TObjectPtr<AActor> HeroLandmark = nullptr;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|World Art")
    TArray<TSoftObjectPtr<UStaticMesh>> ArchitectureMeshes;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|World Art")
    TArray<TSoftObjectPtr<UStaticMesh>> InteriorMeshes;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|World Art")
    TArray<TSoftObjectPtr<UStaticMesh>> PropMeshes;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|World Art")
    TArray<TSoftObjectPtr<UStaticMesh>> FoliageMeshes;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|World Art")
    TArray<TSoftObjectPtr<UMaterialInterface>> SurfaceMaterials;

protected:
    virtual void BeginPlay() override;

    UFUNCTION()
    void HandleZoneBeginOverlap(UPrimitiveComponent* OverlappedComponent, AActor* OtherActor,
        UPrimitiveComponent* OtherComp, int32 OtherBodyIndex, bool bFromSweep,
        const FHitResult& SweepResult);

    UFUNCTION()
    void HandleZoneEndOverlap(UPrimitiveComponent* OverlappedComponent, AActor* OtherActor,
        UPrimitiveComponent* OtherComp, int32 OtherBodyIndex);

    UFUNCTION(BlueprintImplementableEvent, Category="NIAR|World Art")
    void OnPlayerEnteredZone(AActor* PlayerActor);

    UFUNCTION(BlueprintImplementableEvent, Category="NIAR|World Art")
    void OnPlayerExitedZone(AActor* PlayerActor);

private:
    static int32 CountAssignedMeshes(const TArray<TSoftObjectPtr<UStaticMesh>>& Meshes);
    void AddMinimumIssue(const TCHAR* Label, int32 Actual, int32 Required, TArray<FText>& OutIssues) const;
};

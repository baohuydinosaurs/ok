#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "NIARParkingFacility.generated.h"

class USplineComponent;
class UBoxComponent;
class UHierarchicalInstancedStaticMeshComponent;
class UStaticMesh;
class UPrimitiveComponent;

DECLARE_DYNAMIC_MULTICAST_DELEGATE_ThreeParams(FNIARParkingSlotChanged, int32, SlotIndex, AActor*, Occupant, bool, bOccupied);

/** Creates ordered parking bays and occupancy triggers along an authored parking-row spline. */
UCLASS(Blueprintable)
class NIARMINE_API ANIARParkingFacility : public AActor
{
    GENERATED_BODY()

public:
    ANIARParkingFacility();

    virtual void OnConstruction(const FTransform& Transform) override;
    virtual void BeginPlay() override;

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|Parking")
    TObjectPtr<USplineComponent> ParkingRowSpline;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Parking")
    int32 SlotCount = 12;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Parking|Dimensions", meta=(ClampMin="200.0"))
    float SlotSpacing = 280.f;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Parking|Dimensions", meta=(ClampMin="100.0"))
    float SlotWidth = 260.f;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Parking|Dimensions", meta=(ClampMin="200.0"))
    float SlotDepth = 550.f;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Parking|Dimensions")
    float RowOffset = 0.f;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Parking|Meshes")
    TObjectPtr<UStaticMesh> BayMarkingMesh;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Parking")
    bool bGenerateBayMarkings = true;

    /** Only actors carrying this tag count as parked vehicles. */
    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Parking")
    FName VehicleActorTag = TEXT("NIAR_Vehicle");

    UPROPERTY(BlueprintAssignable, Category="NIAR|Parking")
    FNIARParkingSlotChanged OnParkingSlotChanged;

    UFUNCTION(BlueprintPure, Category="NIAR|Parking")
    int32 GetOccupiedSlotCount() const;

    UFUNCTION(BlueprintPure, Category="NIAR|Parking")
    int32 GetAvailableSlotCount() const;

    UFUNCTION(BlueprintPure, Category="NIAR|Parking")
    AActor* GetSlotOccupant(int32 SlotIndex) const;

protected:
    UFUNCTION()
    void HandleSlotBeginOverlap(UPrimitiveComponent* OverlappedComponent, AActor* OtherActor,
        UPrimitiveComponent* OtherComp, int32 OtherBodyIndex, bool bFromSweep, const FHitResult& SweepResult);

    UFUNCTION()
    void HandleSlotEndOverlap(UPrimitiveComponent* OverlappedComponent, AActor* OtherActor,
        UPrimitiveComponent* OtherComp, int32 OtherBodyIndex);

private:
    void RebuildParkingSlots();
    void ClearGeneratedComponents();
    int32 FindSlotIndex(const UPrimitiveComponent* Component) const;

    UPROPERTY(Transient)
    TArray<TObjectPtr<UBoxComponent>> SlotTriggers;

    UPROPERTY(Transient)
    TArray<TObjectPtr<AActor>> SlotOccupants;

    static const FName GeneratedTag;
};

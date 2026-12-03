#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "NIARRoadSpline.generated.h"

class USplineComponent;
class UStaticMesh;
class USplineMeshComponent;

/**
 * Spline-deformed road and optional left/right sidewalk strips.
 * Assign authored meshes whose length runs along local X and whose cross-section is 100 cm wide.
 */
UCLASS(Blueprintable)
class NIARMINE_API ANIARRoadSpline : public AActor
{
    GENERATED_BODY()

public:
    ANIARRoadSpline();

    virtual void OnConstruction(const FTransform& Transform) override;

    UFUNCTION(BlueprintCallable, CallInEditor, Category="NIAR|Environment|Road")
    void RebuildRoad();

    UFUNCTION(BlueprintCallable, CallInEditor, Category="NIAR|Environment|Road")
    void ClearGeneratedRoad();

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|Environment|Road")
    TObjectPtr<USplineComponent> RoadSpline;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Environment|Road|Meshes")
    TObjectPtr<UStaticMesh> RoadSurfaceMesh;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Environment|Road|Meshes")
    TObjectPtr<UStaticMesh> SidewalkMesh;

    /** Optional curb mesh. Author it with its length along local X and width across local Y. */
    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Environment|Road|Meshes")
    TObjectPtr<UStaticMesh> CurbMesh;

    /** Optional centre-lane marking mesh. Use a dashed/repeating material or authored dash segment. */
    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Environment|Road|Meshes")
    TObjectPtr<UStaticMesh> LaneMarkingMesh;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Environment|Road|Dimensions", meta=(ClampMin="100.0"))
    float RoadWidth = 1200.f;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Environment|Road|Dimensions", meta=(ClampMin="50.0"))
    float SidewalkWidth = 250.f;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Environment|Road|Dimensions", meta=(ClampMin="0.0"))
    float SidewalkGap = 20.f;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Environment|Road|Dimensions", meta=(ClampMin="5.0"))
    float CurbWidth = 30.f;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Environment|Road|Dimensions", meta=(ClampMin="2.0"))
    float LaneMarkingWidth = 12.f;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Environment|Road")
    bool bGenerateLeftSidewalk = true;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Environment|Road")
    bool bGenerateRightSidewalk = true;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Environment|Road")
    bool bGenerateCurbs = true;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Environment|Road")
    bool bGenerateCenterLaneMarking = false;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Environment|Road")
    bool bGenerateCollision = true;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Environment|Road")
    bool bRebuildOnConstruction = true;

private:
    void BuildSplineStrip(UStaticMesh* Mesh, float LateralOffset, float WidthScale, const FName& ComponentName);
    static constexpr const TCHAR* GeneratedTag = TEXT("NIAR_GeneratedRoad");
};

#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "NIARStreetLandscape.generated.h"

class USplineComponent;
class UHierarchicalInstancedStaticMeshComponent;
class UStaticMesh;

USTRUCT(BlueprintType)
struct FNIARStreetPropLayer
{
    GENERATED_BODY()

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Landscape")
    FName LayerName = TEXT("StreetTrees");

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Landscape")
    TObjectPtr<UStaticMesh> Mesh = nullptr;

    /** Distance between instances along the spline, in centimetres. */
    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Landscape", meta=(ClampMin="50.0"))
    float Spacing = 900.f;

    /** Signed distance from the spline centre. Positive is right, negative is left. */
    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Landscape")
    float LateralOffset = 500.f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Landscape")
    float LongitudinalJitter = 100.f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Landscape")
    float LateralJitter = 60.f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Landscape")
    float MinScale = 0.9f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Landscape")
    float MaxScale = 1.1f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Landscape")
    float MinYaw = -12.f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Landscape")
    float MaxYaw = 12.f;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Landscape")
    int32 SeedOffset = 0;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Landscape")
    bool bAlignToSpline = true;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Landscape")
    bool bRandomizeYaw = true;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="NIAR|Landscape")
    bool bCastShadow = true;
};

/** Deterministic instanced street trees, shrubs, lights, benches and decorative props along a spline. */
UCLASS(Blueprintable)
class NIARMINE_API ANIARStreetLandscape : public AActor
{
    GENERATED_BODY()

public:
    ANIARStreetLandscape();

    virtual void OnConstruction(const FTransform& Transform) override;

    UFUNCTION(BlueprintCallable, CallInEditor, Category="NIAR|Environment|Landscape")
    void RebuildLandscape();

    UFUNCTION(BlueprintCallable, CallInEditor, Category="NIAR|Environment|Landscape")
    void ClearGeneratedLandscape();

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|Environment|Landscape")
    TObjectPtr<USplineComponent> LayoutSpline;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Environment|Landscape")
    TArray<FNIARStreetPropLayer> PropLayers;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Environment|Landscape")
    int32 RandomSeed = 2417;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Environment|Landscape")
    bool bRebuildOnConstruction = true;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Environment|Landscape")
    bool bGenerateCollision = false;

private:
    void BuildLayer(const FNIARStreetPropLayer& Layer, int32 LayerIndex);
    static const FName GeneratedTag;
};

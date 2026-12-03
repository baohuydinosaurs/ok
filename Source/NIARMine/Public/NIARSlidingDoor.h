#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "NIARInteractable.h"
#include "NIARSlidingDoor.generated.h"

class UStaticMeshComponent;

/** A real in-world sliding door with an interaction contract and replicated-ready state boundary. */
UCLASS()
class NIARMINE_API ANIARSlidingDoor : public AActor, public INIARInteractable
{
    GENERATED_BODY()

public:
    ANIARSlidingDoor();

    virtual void Tick(float DeltaSeconds) override;
    virtual void Interact_Implementation(AActor* InteractingActor) override;
    virtual FText GetInteractionPrompt_Implementation() const override;

    UFUNCTION(BlueprintPure, Category="NIAR|Interaction")
    bool IsOpen() const { return bIsOpen; }

protected:
    virtual void BeginPlay() override;

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|Door")
    TObjectPtr<UStaticMeshComponent> DoorMesh;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Door")
    float SlideDistance = 145.0f;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|Door")
    float SlideSpeed = 3.5f;

private:
    bool bIsOpen = false;
    FVector ClosedLocation = FVector::ZeroVector;
    FVector OpenLocation = FVector::ZeroVector;
};

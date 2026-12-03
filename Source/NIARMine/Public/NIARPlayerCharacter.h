#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Character.h"
#include "NIARPlayerCharacter.generated.h"

class UCameraComponent;
class UNIARAccessComponent;
class UNIARInventoryComponent;
class UNIARWalletComponent;
class UNIARReputationComponent;
class USpringArmComponent;

/**
 * Touch-first third-person player pawn.
 * Axis names are configured in DefaultInput.ini and driven by UE virtual joysticks.
 */
UCLASS()
class NIARMINE_API ANIARPlayerCharacter : public ACharacter
{
    GENERATED_BODY()

public:
    ANIARPlayerCharacter();

    /** Can be bound to a large on-screen Android interaction button in UMG. */
    UFUNCTION(BlueprintCallable, Category="NIAR|Interaction")
    void Interact();

protected:
    virtual void BeginPlay() override;
    virtual void SetupPlayerInputComponent(UInputComponent* PlayerInputComponent) override;

    void MoveForward(float Value);
    void MoveRight(float Value);
    void TurnCamera(float Value);
    void LookCamera(float Value);

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|Camera")
    TObjectPtr<USpringArmComponent> CameraBoom;

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|Camera")
    TObjectPtr<UCameraComponent> FollowCamera;

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|Access")
    TObjectPtr<UNIARAccessComponent> AccessComponent;

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|Inventory")
    TObjectPtr<UNIARInventoryComponent> InventoryComponent;

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|Economy")
    TObjectPtr<UNIARWalletComponent> WalletComponent;

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|Reputation")
    TObjectPtr<UNIARReputationComponent> ReputationComponent;
};

#include "NIARPlayerCharacter.h"
#include "Camera/CameraComponent.h"
#include "GameFramework/SpringArmComponent.h"
#include "Components/InputComponent.h"
#include "Engine/World.h"
#include "NIARInteractable.h"
#include "NIARAccessComponent.h"
#include "NIARInventoryComponent.h"
#include "NIARWalletComponent.h"
#include "NIARReputationComponent.h"

ANIARPlayerCharacter::ANIARPlayerCharacter()
{
    PrimaryActorTick.bCanEverTick = false;

    bUseControllerRotationPitch = false;
    bUseControllerRotationYaw = false;
    bUseControllerRotationRoll = false;

    GetCharacterMovement()->bOrientRotationToMovement = true;
    GetCharacterMovement()->RotationRate = FRotator(0.f, 540.f, 0.f);
    GetCharacterMovement()->MaxWalkSpeed = 360.f;

    CameraBoom = CreateDefaultSubobject<USpringArmComponent>(TEXT("CameraBoom"));
    CameraBoom->SetupAttachment(RootComponent);
    CameraBoom->TargetArmLength = 320.f;
    CameraBoom->bUsePawnControlRotation = true;
    CameraBoom->bEnableCameraLag = true;
    CameraBoom->CameraLagSpeed = 10.f;

    FollowCamera = CreateDefaultSubobject<UCameraComponent>(TEXT("FollowCamera"));
    FollowCamera->SetupAttachment(CameraBoom, USpringArmComponent::SocketName);
    FollowCamera->bUsePawnControlRotation = false;

    AccessComponent = CreateDefaultSubobject<UNIARAccessComponent>(TEXT("AccessComponent"));
    InventoryComponent = CreateDefaultSubobject<UNIARInventoryComponent>(TEXT("InventoryComponent"));
    WalletComponent = CreateDefaultSubobject<UNIARWalletComponent>(TEXT("WalletComponent"));
    ReputationComponent = CreateDefaultSubobject<UNIARReputationComponent>(TEXT("ReputationComponent"));
}

void ANIARPlayerCharacter::BeginPlay()
{
    Super::BeginPlay();
}

void ANIARPlayerCharacter::SetupPlayerInputComponent(UInputComponent* PlayerInputComponent)
{
    Super::SetupPlayerInputComponent(PlayerInputComponent);
    check(PlayerInputComponent);

    PlayerInputComponent->BindAxis(TEXT("MoveForward"), this, &ANIARPlayerCharacter::MoveForward);
    PlayerInputComponent->BindAxis(TEXT("MoveRight"), this, &ANIARPlayerCharacter::MoveRight);
    PlayerInputComponent->BindAxis(TEXT("TurnCamera"), this, &ANIARPlayerCharacter::TurnCamera);
    PlayerInputComponent->BindAxis(TEXT("LookCamera"), this, &ANIARPlayerCharacter::LookCamera);
    PlayerInputComponent->BindAction(TEXT("Interact"), IE_Pressed, this, &ANIARPlayerCharacter::Interact);
}

void ANIARPlayerCharacter::MoveForward(float Value)
{
    if (Controller && FMath::Abs(Value) > KINDA_SMALL_NUMBER)
    {
        AddMovementInput(FRotationMatrix(FRotator(0.f, Controller->GetControlRotation().Yaw, 0.f)).GetUnitAxis(EAxis::X), Value);
    }
}

void ANIARPlayerCharacter::MoveRight(float Value)
{
    if (Controller && FMath::Abs(Value) > KINDA_SMALL_NUMBER)
    {
        AddMovementInput(FRotationMatrix(FRotator(0.f, Controller->GetControlRotation().Yaw, 0.f)).GetUnitAxis(EAxis::Y), Value);
    }
}

void ANIARPlayerCharacter::TurnCamera(float Value)
{
    AddControllerYawInput(Value);
}

void ANIARPlayerCharacter::LookCamera(float Value)
{
    AddControllerPitchInput(Value);
}

void ANIARPlayerCharacter::Interact()
{
    if (!FollowCamera) return;

    const FVector Start = FollowCamera->GetComponentLocation();
    const FVector End = Start + FollowCamera->GetForwardVector() * 450.0f;
    FHitResult Hit;
    FCollisionQueryParams Params(SCENE_QUERY_STAT(NIARPlayerInteract), false, this);

    if (GetWorld()->LineTraceSingleByChannel(Hit, Start, End, ECC_Visibility, Params))
    {
        AActor* Target = Hit.GetActor();
        if (Target && Target->GetClass()->ImplementsInterface(UNIARInteractable::StaticClass()))
        {
            INIARInteractable::Execute_Interact(Target, this);
        }
    }
}

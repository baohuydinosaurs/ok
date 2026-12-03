#include "NIARPedestrianCrossingRequest.h"

#include "Components/BoxComponent.h"
#include "GameFramework/Pawn.h"
#include "NIARIntersectionController.h"

ANIARPedestrianCrossingRequest::ANIARPedestrianCrossingRequest()
{
    PrimaryActorTick.bCanEverTick = false;
    RequestVolume = CreateDefaultSubobject<UBoxComponent>(TEXT("RequestVolume"));
    SetRootComponent(RequestVolume);
    RequestVolume->SetBoxExtent(FVector(180.f, 180.f, 120.f));
    RequestVolume->SetCollisionEnabled(ECollisionEnabled::QueryOnly);
    RequestVolume->SetCollisionResponseToAllChannels(ECR_Ignore);
    RequestVolume->SetCollisionResponseToChannel(ECC_Pawn, ECR_Overlap);
    RequestVolume->SetGenerateOverlapEvents(true);
}

void ANIARPedestrianCrossingRequest::BeginPlay()
{
    Super::BeginPlay();
    if (RequestVolume)
    {
        RequestVolume->OnComponentBeginOverlap.AddDynamic(this, &ANIARPedestrianCrossingRequest::HandleRequestOverlap);
    }
}

void ANIARPedestrianCrossingRequest::HandleRequestOverlap(UPrimitiveComponent* OverlappedComponent,
    AActor* OtherActor, UPrimitiveComponent* OtherComp, int32 OtherBodyIndex, bool bFromSweep, const FHitResult& SweepResult)
{
    APawn* Pawn = Cast<APawn>(OtherActor);
    if (!Pawn || !IsValid(IntersectionController))
    {
        return;
    }
    if (bPlayerOnly && !Pawn->IsPlayerControlled())
    {
        return;
    }
    if (!RequiredActorTag.IsNone() && !OtherActor->ActorHasTag(RequiredActorTag))
    {
        return;
    }
    IntersectionController->RequestPedestrianCrossing();
}

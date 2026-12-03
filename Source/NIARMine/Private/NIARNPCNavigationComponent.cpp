#include "NIARNPCNavigationComponent.h"
#include "NIARNPCCharacter.h"
#include "NIARNPCNeedsComponent.h"
#include "AIController.h"
#include "Engine/World.h"
#include "EngineUtils.h"

UNIARNPCNavigationComponent::UNIARNPCNavigationComponent(){ PrimaryComponentTick.bCanEverTick=false; }

void UNIARNPCNavigationComponent::BeginPlay(){
 Super::BeginPlay();
 if(ANIARNPCCharacter* NPC=Cast<ANIARNPCCharacter>(GetOwner())){
  if(UNIARNPCScheduleComponent* S=NPC->GetScheduleComponent())
   S->OnActivityChanged.AddUObject(this,&UNIARNPCNavigationComponent::HandleActivityChanged);
  if(UNIARNPCNeedsComponent* N=NPC->GetNeedsComponent())
   N->OnNeedsChangedNative.AddUObject(this,&UNIARNPCNavigationComponent::HandleNeedsChanged);
  RefreshActivityDestination();
 }
}

void UNIARNPCNavigationComponent::EndPlay(const EEndPlayReason::Type Reason){
 if(ANIARNPCCharacter* NPC=Cast<ANIARNPCCharacter>(GetOwner())){
  if(UNIARNPCScheduleComponent* S=NPC->GetScheduleComponent()) S->OnActivityChanged.RemoveAll(this);
  if(UNIARNPCNeedsComponent* N=NPC->GetNeedsComponent()) N->OnNeedsChangedNative.RemoveAll(this);
 }
 Super::EndPlay(Reason);
}

void UNIARNPCNavigationComponent::HandleActivityChanged(ENIARNPCActivity,ENIARNPCActivity){ RefreshActivityDestination(); }
void UNIARNPCNavigationComponent::HandleNeedsChanged(){ RefreshActivityDestination(); }

FName UNIARNPCNavigationComponent::GetNeedDrivenDestinationTag(const UNIARNPCNeedsComponent* N) const{
 if(!N)return NAME_None;
 // Urgent physiological needs take priority over the clock-based routine.
 if(N->GetThirst()<25.0f)return TEXT("NIAR_Drinking");
 if(N->GetHunger()<25.0f)return TEXT("NIAR_Eating");
 if(N->GetEnergy()<20.0f)return TEXT("NIAR_Resting");
 if(N->GetHygiene()<20.0f)return TEXT("NIAR_Hygiene");
 if(N->GetSocial()<20.0f)return TEXT("NIAR_Socializing");
 return NAME_None;
}

FName UNIARNPCNavigationComponent::GetDestinationTag(ENIARNPCActivity A) const{
 switch(A){
 case ENIARNPCActivity::Sleeping:return TEXT("NIAR_Sleeping");
 case ENIARNPCActivity::Preparing:return TEXT("NIAR_Preparing");
 case ENIARNPCActivity::Commuting:return TEXT("NIAR_Commuting");
 case ENIARNPCActivity::Working:return TEXT("NIAR_Working");
 case ENIARNPCActivity::Eating:return TEXT("NIAR_Eating");
 case ENIARNPCActivity::Exercising:return TEXT("NIAR_Exercising");
 case ENIARNPCActivity::Socializing:return TEXT("NIAR_Socializing");
 case ENIARNPCActivity::Relaxing:return TEXT("NIAR_Relaxing");
 default:return NAME_None;
 }
}

void UNIARNPCNavigationComponent::RefreshActivityDestination(){
 bHasActivityDestination=false;
 ANIARNPCCharacter* NPC=Cast<ANIARNPCCharacter>(GetOwner()); if(!NPC)return;
 AAIController* AI=Cast<AAIController>(NPC->GetController()); if(!AI)return;
 const UNIARNPCScheduleComponent* S=NPC->GetScheduleComponent(); if(!S)return;
 const UNIARNPCNeedsComponent* N=NPC->GetNeedsComponent();
 FName Tag=GetNeedDrivenDestinationTag(N);
 if(Tag.IsNone())Tag=GetDestinationTag(S->GetCurrentActivity());
 if(Tag.IsNone())return;
 if(Tag==CurrentDestinationTag && bHasActivityDestination)return;
 CurrentDestinationTag=Tag;
 UWorld* W=GetWorld(); if(!W)return;
 for(TActorIterator<AActor> It(W);It;++It){
  AActor* A=*It;
  if(A&&A!=NPC&&A->ActorHasTag(Tag)){
   const EPathFollowingRequestResult::Type R=AI->MoveToActor(A,AcceptanceRadius,true,true,true,nullptr,true);
   bHasActivityDestination=(R!=EPathFollowingRequestResult::Failed);
   return;
  }
 }
 AI->StopMovement();
}

#include "NIARNPCNavigationComponent.h"
#include "NIARNPCCharacter.h"
#include "NIARNPCNeedsComponent.h"
#include "AIController.h"
#include "Navigation/PathFollowingComponent.h"
#include "Engine/World.h"
#include "EngineUtils.h"

UNIARNPCNavigationComponent::UNIARNPCNavigationComponent(){ PrimaryComponentTick.bCanEverTick=false; }
void UNIARNPCNavigationComponent::BeginPlay(){
 Super::BeginPlay();
 if(ANIARNPCCharacter* NPC=Cast<ANIARNPCCharacter>(GetOwner())){
  if(UNIARNPCScheduleComponent* S=NPC->GetScheduleComponent()) S->OnActivityChanged.AddUObject(this,&UNIARNPCNavigationComponent::HandleActivityChanged);
  if(UNIARNPCNeedsComponent* N=NPC->GetNeedsComponent()) N->OnNeedsChangedNative.AddUObject(this,&UNIARNPCNavigationComponent::HandleNeedsChanged);
  if(AAIController* AI=Cast<AAIController>(NPC->GetController())) AI->ReceiveMoveCompleted.AddDynamic(this,&UNIARNPCNavigationComponent::HandleMoveCompleted);
  RefreshActivityDestination();
 }
}
void UNIARNPCNavigationComponent::EndPlay(const EEndPlayReason::Type Reason){
 if(ANIARNPCCharacter* NPC=Cast<ANIARNPCCharacter>(GetOwner())){
  if(UNIARNPCScheduleComponent* S=NPC->GetScheduleComponent()) S->OnActivityChanged.RemoveAll(this);
  if(UNIARNPCNeedsComponent* N=NPC->GetNeedsComponent()) N->OnNeedsChangedNative.RemoveAll(this);
  if(AAIController* AI=Cast<AAIController>(NPC->GetController())) AI->ReceiveMoveCompleted.RemoveDynamic(this,&UNIARNPCNavigationComponent::HandleMoveCompleted);
 }
 Super::EndPlay(Reason);
}
void UNIARNPCNavigationComponent::HandleActivityChanged(ENIARNPCActivity,ENIARNPCActivity){ RefreshActivityDestination(); }
void UNIARNPCNavigationComponent::HandleNeedsChanged(){ RefreshActivityDestination(); }
void UNIARNPCNavigationComponent::HandleMoveCompleted(FAIRequestID, TEnumAsByte<EPathFollowingResult::Type> Result){
 if(Result==EPathFollowingResult::Success) CompleteDestinationActivity();
 else bHasActivityDestination=false;
}
void UNIARNPCNavigationComponent::CompleteDestinationActivity(){
 ANIARNPCCharacter* NPC=Cast<ANIARNPCCharacter>(GetOwner()); if(!NPC)return;
 UNIARNPCNeedsComponent* N=NPC->GetNeedsComponent(); if(!N)return;
 if(CurrentDestinationTag==TEXT("NIAR_Drinking")) N->ApplyNeedRecovery(0,55,0,0,0);
 else if(CurrentDestinationTag==TEXT("NIAR_Eating")) N->ApplyNeedRecovery(45,8,0,0,0);
 else if(CurrentDestinationTag==TEXT("NIAR_Resting")||CurrentDestinationTag==TEXT("NIAR_Sleeping")) N->ApplyNeedRecovery(0,0,45,0,0);
 else if(CurrentDestinationTag==TEXT("NIAR_Hygiene")) N->ApplyNeedRecovery(0,0,0,0,55);
 else if(CurrentDestinationTag==TEXT("NIAR_Socializing")) N->ApplyNeedRecovery(0,0,0,40,0);
 else if(CurrentDestinationTag==TEXT("NIAR_Exercising")) N->ApplyNeedRecovery(0,-8,-8,0,0);
 bHasActivityDestination=false;
 RefreshActivityDestination();
}
FName UNIARNPCNavigationComponent::GetNeedDrivenDestinationTag(const UNIARNPCNeedsComponent* N) const{
 if(!N)return NAME_None;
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
 ANIARNPCCharacter* NPC=Cast<ANIARNPCCharacter>(GetOwner()); if(!NPC)return;
 AAIController* AI=Cast<AAIController>(NPC->GetController()); if(!AI)return;
 const UNIARNPCScheduleComponent* S=NPC->GetScheduleComponent(); if(!S)return;
 const UNIARNPCNeedsComponent* N=NPC->GetNeedsComponent();
 FName Tag=GetNeedDrivenDestinationTag(N); if(Tag.IsNone())Tag=GetDestinationTag(S->GetCurrentActivity());
 if(Tag.IsNone())return;
 if(Tag==CurrentDestinationTag&&bHasActivityDestination)return;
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
 AI->StopMovement(); bHasActivityDestination=false;
}

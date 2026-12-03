#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "NIARPointOfInterest.generated.h"

UENUM(BlueprintType)
enum class ENIARPointOfInterestType : uint8
{
    Landmark, Shop, Restaurant, Office, Residence, PublicService, Recreation, Sanctuary
};

/** Named world destination for maps, discovery, navigation and future phone UI. */
UCLASS(Blueprintable)
class NIARMINE_API ANIARPointOfInterest : public AActor
{
    GENERATED_BODY()
public:
    ANIARPointOfInterest();

    UPROPERTY(EditInstanceOnly, BlueprintReadOnly, Category="NIAR|World")
    FName PointId;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|World")
    FText DisplayName;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|World")
    ENIARPointOfInterestType PointType = ENIARPointOfInterestType::Landmark;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|World", meta=(MultiLine="true"))
    FText Description;

    UPROPERTY(EditAnywhere, BlueprintReadOnly, Category="NIAR|World")
    bool bShowOnMap = true;

    UFUNCTION(BlueprintImplementableEvent, Category="NIAR|World")
    void OnPlayerDiscovered(AActor* Player);
};
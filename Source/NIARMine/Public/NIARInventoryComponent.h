#pragma once

#include "CoreMinimal.h"
#include "Components/ActorComponent.h"
#include "NIARInventoryComponent.generated.h"

USTRUCT(BlueprintType)
struct FNIARInventoryEntry
{
    GENERATED_BODY()

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|Inventory")
    FName ItemId;

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="NIAR|Inventory")
    int32 Quantity = 0;
};

DECLARE_DYNAMIC_MULTICAST_DELEGATE_OneParam(FNIARInventoryChanged, FName, ChangedItemId);

/** Lightweight ID-based inventory. Catalog assets define presentation and stack rules. */
UCLASS(ClassGroup=(NIAR), meta=(BlueprintSpawnableComponent))
class NIARMINE_API UNIARInventoryComponent : public UActorComponent
{
    GENERATED_BODY()
public:
    UFUNCTION(BlueprintCallable, Category="NIAR|Inventory")
    bool AddItem(FName ItemId, int32 Quantity, int32 MaxStackSize = 99);

    UFUNCTION(BlueprintCallable, Category="NIAR|Inventory")
    bool RemoveItem(FName ItemId, int32 Quantity);

    UFUNCTION(BlueprintPure, Category="NIAR|Inventory")
    bool HasItem(FName ItemId, int32 Quantity = 1) const;

    UFUNCTION(BlueprintPure, Category="NIAR|Inventory")
    int32 GetItemCount(FName ItemId) const;

    UFUNCTION(BlueprintPure, Category="NIAR|Inventory")
    const TArray<FNIARInventoryEntry>& GetEntries() const { return Entries; }

    UPROPERTY(BlueprintAssignable, Category="NIAR|Inventory")
    FNIARInventoryChanged OnInventoryChanged;

protected:
    UPROPERTY(VisibleAnywhere, SaveGame, BlueprintReadOnly, Category="NIAR|Inventory")
    TArray<FNIARInventoryEntry> Entries;
};
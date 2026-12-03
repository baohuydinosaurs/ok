#include "NIARInventoryComponent.h"

bool UNIARInventoryComponent::AddItem(FName ItemId, int32 Quantity, int32 MaxStackSize)
{
    if (ItemId.IsNone() || Quantity <= 0 || MaxStackSize <= 0) return false;
    int32 Remaining = Quantity;
    for (FNIARInventoryEntry& Entry : Entries)
    {
        if (Entry.ItemId != ItemId || Entry.Quantity >= MaxStackSize) continue;
        const int32 Added = FMath::Min(Remaining, MaxStackSize - Entry.Quantity);
        Entry.Quantity += Added;
        Remaining -= Added;
        if (Remaining == 0) break;
    }
    while (Remaining > 0)
    {
        FNIARInventoryEntry& NewEntry = Entries.AddDefaulted_GetRef();
        NewEntry.ItemId = ItemId;
        NewEntry.Quantity = FMath::Min(Remaining, MaxStackSize);
        Remaining -= NewEntry.Quantity;
    }
    OnInventoryChanged.Broadcast(ItemId);
    return true;
}

bool UNIARInventoryComponent::RemoveItem(FName ItemId, int32 Quantity)
{
    if (ItemId.IsNone() || Quantity <= 0 || GetItemCount(ItemId) < Quantity) return false;
    int32 Remaining = Quantity;
    for (int32 Index = Entries.Num() - 1; Index >= 0 && Remaining > 0; --Index)
    {
        if (Entries[Index].ItemId != ItemId) continue;
        const int32 Removed = FMath::Min(Remaining, Entries[Index].Quantity);
        Entries[Index].Quantity -= Removed;
        Remaining -= Removed;
        if (Entries[Index].Quantity <= 0) Entries.RemoveAt(Index);
    }
    OnInventoryChanged.Broadcast(ItemId);
    return true;
}

bool UNIARInventoryComponent::HasItem(FName ItemId, int32 Quantity) const
{
    return Quantity > 0 && GetItemCount(ItemId) >= Quantity;
}

int32 UNIARInventoryComponent::GetItemCount(FName ItemId) const
{
    int32 Total = 0;
    for (const FNIARInventoryEntry& Entry : Entries)
        if (Entry.ItemId == ItemId) Total += Entry.Quantity;
    return Total;
}
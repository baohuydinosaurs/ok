#include "NIARItemDefinition.h"

FPrimaryAssetId UNIARItemDefinition::GetPrimaryAssetId() const
{
    return FPrimaryAssetId(FPrimaryAssetType(TEXT("NIARItem")), ItemId.IsNone() ? GetFName() : ItemId);
}
#include "NIARTrafficStopLine.h"

#include "NIARIntersectionController.h"

ANIARTrafficStopLine::ANIARTrafficStopLine()
{
    PrimaryActorTick.bCanEverTick = false;
}

bool ANIARTrafficStopLine::IsGreenForApproach() const
{
    if (!IsValid(Controller))
    {
        return false;
    }
    return Approach == ENIARTrafficApproach::ApproachA
        ? Controller->IsApproachAAllowedToProceed()
        : Controller->IsApproachBAllowedToProceed();
}

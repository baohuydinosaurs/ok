#pragma once

#include "CoreMinimal.h"
#include "Components/ActorComponent.h"
#include "NIARWalletComponent.generated.h"

DECLARE_DYNAMIC_MULTICAST_DELEGATE_TwoParams(FNIARWalletChanged, int64, NewBalance, int64, Delta);

/** Integer minor-unit wallet. No floating-point currency rounding. */
UCLASS(ClassGroup=(NIAR), meta=(BlueprintSpawnableComponent))
class NIARMINE_API UNIARWalletComponent : public UActorComponent
{
    GENERATED_BODY()
public:
    UFUNCTION(BlueprintPure, Category="NIAR|Economy")
    int64 GetBalance() const { return Balance; }

    UFUNCTION(BlueprintCallable, Category="NIAR|Economy")
    bool TryCredit(int64 Amount);

    UFUNCTION(BlueprintCallable, Category="NIAR|Economy")
    bool TryDebit(int64 Amount);

    UFUNCTION(BlueprintCallable, Category="NIAR|Economy")
    bool TryTransferTo(UNIARWalletComponent* Recipient, int64 Amount);

    UPROPERTY(BlueprintAssignable, Category="NIAR|Economy")
    FNIARWalletChanged OnBalanceChanged;

protected:
    UPROPERTY(EditAnywhere, SaveGame, BlueprintReadOnly, Category="NIAR|Economy", meta=(ClampMin="0"))
    int64 Balance = 0;
};
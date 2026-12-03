export class PayrollSystem{
 #ledger=[];
 constructor(events,wallets){this.events=events;this.wallets=wallets}
 pay(contract,day,amount=contract.baseSalary){if(this.#ledger.some(x=>x.npcId===contract.npcId&&x.day===day))return false;if(!this.wallets.credit(contract.npcId,amount,"salary:"+contract.jobId))return false;const row={npcId:contract.npcId,jobId:contract.jobId,day,amount,paidAt:Date.now()};this.#ledger.push(row);this.events.emit("career:salary-paid",row);return true}
 ledger(){return this.#ledger.map(x=>({...x}))}
 snapshot(){return this.ledger()}
 restore(items=[]){this.#ledger=items.map(x=>({...x}))}
}
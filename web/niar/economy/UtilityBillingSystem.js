export class UtilityBillingSystem {
  #bills=new Map();
  constructor(events){this.events=events}
  issue({id,homeId,householdId=null,day,amount,type="electricity"}){if(!id||!homeId||this.#bills.has(id))return false;this.#bills.set(id,{id,homeId,householdId,day,amount:Math.max(0,Number(amount)||0),type,status:"unpaid"});this.events.emit("bill:issued",this.get(id));return true}
  pay(id,walletId,wallet){const b=this.#bills.get(id);if(!b||b.status!=="unpaid"||!wallet.debit(walletId,b.amount,"utility:"+b.type))return false;b.status="paid";this.events.emit("bill:paid",this.get(id));return true}
  unpaid(){return [...this.#bills.values()].filter(b=>b.status==="unpaid").map(b=>({...b}))}
  get(id){const b=this.#bills.get(id);return b?{...b}:null}
  snapshot(){return [...this.#bills.values()].map(b=>({...b}))}
  restore(items=[]){this.#bills.clear();for(const b of items)this.#bills.set(b.id,{...b})}
}
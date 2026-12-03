export class NPCWalletSystem {
  #accounts=new Map();
  constructor(events){this.events=events}
  open(id,balance=0){if(!id)return false;if(!this.#accounts.has(id))this.#accounts.set(id,{balance:Math.max(0,Number(balance)||0),income:0,expenses:0});return true}
  balance(id){return this.#accounts.get(id)?.balance??0}
  credit(id,amount,reason="income"){const a=this.#accounts.get(id),v=Number(amount);if(!a||!Number.isFinite(v)||v<=0)return false;a.balance+=v;a.income+=v;this.events.emit("wallet:changed",{id,balance:a.balance,amount:v,reason});return true}
  debit(id,amount,reason="expense"){const a=this.#accounts.get(id),v=Number(amount);if(!a||!Number.isFinite(v)||v<=0||a.balance<v)return false;a.balance-=v;a.expenses+=v;this.events.emit("wallet:changed",{id,balance:a.balance,amount:-v,reason});return true}
  snapshot(){return [...this.#accounts].map(([id,a])=>({id,...a}))}
  restore(items=[]){this.#accounts.clear();for(const a of items)this.#accounts.set(a.id,{balance:a.balance,income:a.income,expenses:a.expenses})}
}
export class InventorySystem {
  constructor(){this.stocks=new Map()}
  define(id,name,quantity=0,unit="unit"){if(!id||this.stocks.has(id))return false;this.stocks.set(id,{id,name,quantity:Math.max(0,Number(quantity)||0),unit});return this.get(id)}
  get(id){const v=this.stocks.get(id);return v?{...v}:null}
  all(){return [...this.stocks.keys()].map(id=>this.get(id))}
  add(id,quantity){const v=this.stocks.get(id),n=Number(quantity);if(!v||!Number.isFinite(n)||n<=0)return false;v.quantity+=n;return this.get(id)}
  remove(id,quantity){const v=this.stocks.get(id),n=Number(quantity);if(!v||!Number.isFinite(n)||n<=0||v.quantity<n)return false;v.quantity-=n;return this.get(id)}
  snapshot(){return this.all()}
  restore(rows=[]){this.stocks.clear();for(const v of rows)this.define(v.id,v.name,v.quantity,v.unit)}
}
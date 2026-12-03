export class SupplyChainSystem {
  constructor(events){this.events=events;this.orders=new Map()}
  order(v){if(!v?.id||this.orders.has(v.id)||!v.supplierId||!v.itemId||!(Number(v.quantity)>0))return null;const o={id:v.id,supplierId:v.supplierId,itemId:v.itemId,quantity:Number(v.quantity),status:"ordered",createdAt:v.createdAt??0,deliveredAt:null};this.orders.set(o.id,o);this.events?.emit("commerce:supply-ordered",{...o});return {...o}}
  deliver(id,inventory){const o=this.orders.get(id);if(!o||o.status!=="ordered"||!inventory.add(o.itemId,o.quantity))return false;o.status="delivered";this.events?.emit("commerce:supply-delivered",{...o});return {...o}}
  all(){return [...this.orders.values()].map(v=>({...v}))}
  snapshot(){return this.all()}
  restore(rows=[]){this.orders.clear();for(const v of rows)this.orders.set(v.id,{...v})}
}
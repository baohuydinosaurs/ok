export class StoreSystem {
  constructor(events,businesses,inventory){this.events=events;this.businesses=businesses;this.inventory=inventory;this.sales=[]}
  sell(businessId,itemId,quantity,unitPrice){const b=this.businesses.get(businessId),stock=this.inventory.get(itemId),q=Number(quantity),price=Number(unitPrice);if(!b||b.status!=="open"||!stock||!Number.isFinite(q)||q<=0||!Number.isFinite(price)||price<0||stock.quantity<q)return null;this.inventory.remove(itemId,q);const sale={id:"sale-"+(this.sales.length+1),businessId,itemId,quantity:q,total:q*price};this.sales.push(sale);const live=this.businesses.records.get(businessId);live.cash+=sale.total;this.events?.emit("commerce:sale",{...sale});return {...sale}}
  history(){return this.sales.map(v=>({...v}))}
  snapshot(){return this.history()}
  restore(rows=[]){this.sales=rows.map(v=>({...v}))}
}
export class RestaurantSystem {
  constructor(events,businesses){this.events=events;this.businesses=businesses;this.orders=new Map()}
  placeOrder(v){const b=this.businesses.get(v?.businessId);if(!b||b.type!=="restaurant"||b.status!=="open"||!v.id||this.orders.has(v.id)||!v.customerId||!Array.isArray(v.items)||!v.items.length)return null;const o={id:v.id,businessId:v.businessId,customerId:v.customerId,items:v.items.map(x=>({...x})),status:"received",total:v.items.reduce((s,x)=>s+Math.max(0,Number(x.price)||0)*Math.max(1,Number(x.quantity)||1),0)};this.orders.set(o.id,o);this.events?.emit("commerce:restaurant-order",{...o});return {...o,items:o.items.map(x=>({...x}))}}
  advance(id,status){const o=this.orders.get(id);const flow=["received","preparing","ready","served","cancelled"];if(!o||!flow.includes(status)||flow.indexOf(status)<flow.indexOf(o.status)||o.status==="served"||o.status==="cancelled")return false;o.status=status;this.events?.emit("commerce:restaurant-status",{...o});return {...o}}
  all(){return [...this.orders.values()].map(v=>({...v,items:v.items.map(x=>({...x}))}))}
  snapshot(){return this.all()}
  restore(rows=[]){this.orders.clear();for(const v of rows)this.orders.set(v.id,{...v,items:(v.items??[]).map(x=>({...x}))})}
}
export class WasteManagementSystem {
  constructor(){this.bins=new Map();this.routes=new Map();this.collections=[];}
  addBin({id,name,capacity=100,fill=0,zone="central"}){if(!id||this.bins.has(id)||capacity<=0)return false;this.bins.set(id,{id,name,capacity,fill:Math.max(0,Math.min(capacity,fill)),zone});return true;}
  addWaste(id,amount){const b=this.bins.get(id);if(!b)return false;b.fill=Math.min(b.capacity,b.fill+Math.max(0,amount));return true;}
  addRoute({id,name,binIds=[]}){if(!id||this.routes.has(id)||binIds.some(x=>!this.bins.has(x)))return false;this.routes.set(id,{id,name,binIds:[...binIds]});return true;}
  collect(routeId,vehicle="sanitation-01"){const r=this.routes.get(routeId);if(!r)return null;let collected=0;for(const id of r.binIds){const b=this.bins.get(id);collected+=b.fill;b.fill=0;}const record={routeId,vehicle,collected,at:Date.now()};this.collections.push(record);if(this.collections.length>100)this.collections.shift();return record;}
  all(){return [...this.bins.values()];}
  snapshot(){return {bins:this.all().map(b=>({...b})),routes:[...this.routes.values()].map(r=>({...r,binIds:[...r.binIds]})),collections:this.collections.map(c=>({...c}))};}
  restore(d={}){this.bins=new Map((d.bins??[]).map(b=>[b.id,{...b}]));this.routes=new Map((d.routes??[]).map(r=>[r.id,{...r,binIds:[...r.binIds]}]));this.collections=(d.collections??[]).map(c=>({...c}));}
}
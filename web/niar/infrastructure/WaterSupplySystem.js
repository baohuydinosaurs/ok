export class WaterSupplySystem {
  constructor(){this.sources=new Map();this.users=new Map();this.last={available:0,demand:0,delivered:0,shortfall:0};}
  addSource({id,name,capacity,available=capacity}){if(!id||this.sources.has(id)||capacity<0)return false;this.sources.set(id,{id,name,capacity,available:Math.min(capacity,Math.max(0,available))});return true;}
  addConsumer({id,name,demand,priority=5,enabled=true}){if(!id||this.users.has(id)||demand<0)return false;this.users.set(id,{id,name,demand,priority,enabled,delivered:0});return true;}
  distribute(){let water=[...this.sources.values()].reduce((a,s)=>a+s.available,0),demand=0,delivered=0;for(const c of [...this.users.values()].filter(x=>x.enabled).sort((a,b)=>a.priority-b.priority)){demand+=c.demand;c.delivered=Math.min(c.demand,water);water-=c.delivered;delivered+=c.delivered;}this.last={available:[...this.sources.values()].reduce((a,s)=>a+s.available,0),demand,delivered,shortfall:Math.max(0,demand-delivered)};return {...this.last};}
  replenish(id,amount){const s=this.sources.get(id);if(!s)return false;s.available=Math.min(s.capacity,s.available+Math.max(0,amount));return true;}
  snapshot(){return {sources:[...this.sources.values()],users:[...this.users.values()],last:{...this.last}};}
  restore(d={}){this.sources=new Map((d.sources??[]).map(x=>[x.id,{...x}]));this.users=new Map((d.users??[]).map(x=>[x.id,{...x}]));this.last={...(d.last??{available:0,demand:0,delivered:0,shortfall:0})};}
}
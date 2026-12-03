export class PowerGridSystem {
  constructor(){this.sources=new Map();this.consumers=new Map();this.last={generated:0,demand:0,supplied:0,shortfall:0};}
  addSource({id,name,capacity,online=true}){if(!id||this.sources.has(id)||capacity<0)return false;this.sources.set(id,{id,name,capacity,online});return true;}
  addConsumer({id,name,demand,priority=5,enabled=true}){if(!id||this.consumers.has(id)||demand<0)return false;this.consumers.set(id,{id,name,demand,priority,enabled,supplied:0});return true;}
  allocate(){let power=[...this.sources.values()].filter(s=>s.online).reduce((a,s)=>a+s.capacity,0),demand=0,supplied=0;const list=[...this.consumers.values()].filter(c=>c.enabled).sort((a,b)=>a.priority-b.priority);for(const c of list){demand+=c.demand;c.supplied=Math.min(c.demand,power);power-=c.supplied;supplied+=c.supplied;}this.last={generated:[...this.sources.values()].filter(s=>s.online).reduce((a,s)=>a+s.capacity,0),demand,supplied,shortfall:Math.max(0,demand-supplied)};return {...this.last};}
  snapshot(){return {sources:[...this.sources.values()],consumers:[...this.consumers.values()],last:{...this.last}};}
  restore(d={}){this.sources=new Map((d.sources??[]).map(x=>[x.id,{...x}]));this.consumers=new Map((d.consumers??[]).map(x=>[x.id,{...x}]));this.last={...(d.last??{generated:0,demand:0,supplied:0,shortfall:0})};}
}
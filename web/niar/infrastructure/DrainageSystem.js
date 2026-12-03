export class DrainageSystem {
  constructor(){this.zones=new Map();}
  addZone({id,name,capacity,waterLoad=0}){if(!id||this.zones.has(id)||capacity<0)return false;this.zones.set(id,{id,name,capacity,waterLoad:Math.max(0,waterLoad)});return true;}
  addRain(id,amount){const z=this.zones.get(id);if(!z)return false;z.waterLoad=Math.max(0,z.waterLoad+Math.max(0,amount));return true;}
  tick(minutes=1){for(const z of this.zones.values())z.waterLoad=Math.max(0,z.waterLoad-Math.max(0,minutes)*z.capacity/60);}
  status(id){const z=this.zones.get(id);if(!z)return null;return {...z,floodRisk:z.waterLoad>z.capacity?"flooded":z.waterLoad>z.capacity*.7?"high":"normal"};}
  all(){return [...this.zones.keys()].map(id=>this.status(id));}
  snapshot(){return [...this.zones.values()].map(z=>({...z}));}
  restore(data=[]){this.zones=new Map(data.map(z=>[z.id,{...z}]));}
}
export class TrafficFlowSystem{
 #segments=new Map();
 constructor(events){this.events=events}
 define(id,capacity=10){this.#segments.set(id,{id,capacity,vehicles:0,level:"free"})}
 enter(id,vehicleId){const s=this.#segments.get(id);if(!s)return false;s.vehicles++;s.level=s.vehicles>=s.capacity?"congested":s.vehicles>=s.capacity*.65?"busy":"free";this.events.emit("transport:traffic",{...s,vehicleId});return true}
 leave(id){const s=this.#segments.get(id);if(!s)return false;s.vehicles=Math.max(0,s.vehicles-1);s.level=s.vehicles>=s.capacity?"congested":s.vehicles>=s.capacity*.65?"busy":"free";return true}
 get(id){const s=this.#segments.get(id);return s?{...s}:null}
 all(){return [...this.#segments.values()].map(s=>({...s}))}
 snapshot(){return this.all()}
 restore(items=[]){this.#segments.clear();for(const s of items)this.#segments.set(s.id,{...s})}
}
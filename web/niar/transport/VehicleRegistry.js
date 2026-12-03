export class VehicleRegistry{
 #vehicles=new Map();
 register(vehicle){if(!vehicle?.id||this.#vehicles.has(vehicle.id))return false;this.#vehicles.set(vehicle.id,{status:"available",fuel:100,...vehicle});return true}
 get(id){const v=this.#vehicles.get(id);return v?{...v}:null}
 update(id,patch){const v=this.#vehicles.get(id);if(!v)return false;Object.assign(v,patch);return true}
 available(type){return [...this.#vehicles.values()].filter(v=>v.status==="available"&&(!type||v.type===type)).map(v=>({...v}))}
 all(){return [...this.#vehicles.values()].map(v=>({...v}))}
 snapshot(){return this.all()}
 restore(items=[]){this.#vehicles.clear();for(const v of items)this.#vehicles.set(v.id,{...v})}
}
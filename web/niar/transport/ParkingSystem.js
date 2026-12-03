export class ParkingSystem{
 #lots=new Map();#parked=new Map();
 constructor(events){this.events=events}
 addLot(lot){if(!lot?.id||this.#lots.has(lot.id))return false;this.#lots.set(lot.id,{...lot,capacity:Math.max(1,lot.capacity??10)});return true}
 park(vehicleId,lotId){const lot=this.#lots.get(lotId);if(!lot||this.#parked.has(vehicleId)||[...this.#parked.values()].filter(x=>x.lotId===lotId).length>=lot.capacity)return false;this.#parked.set(vehicleId,{vehicleId,lotId});this.events.emit("transport:parked",{vehicleId,lotId});return true}
 release(vehicleId){const p=this.#parked.get(vehicleId);if(!p)return false;this.#parked.delete(vehicleId);this.events.emit("transport:parking-released",p);return true}
 lots(){return [...this.#lots.values()].map(l=>({...l,occupied:[...this.#parked.values()].filter(p=>p.lotId===l.id).length}))}
 snapshot(){return {lots:[...this.#lots.values()],parked:[...this.#parked.values()]}}
 restore(data={}){this.#lots.clear();this.#parked.clear();for(const l of data.lots??[])this.#lots.set(l.id,{...l});for(const p of data.parked??[])this.#parked.set(p.vehicleId,{...p})}
}
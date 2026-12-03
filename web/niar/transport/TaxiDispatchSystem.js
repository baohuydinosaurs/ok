export class TaxiDispatchSystem{
 #rides=new Map();
 constructor(vehicles,events){this.vehicles=vehicles;this.events=events}
 request(npcId,from,to){const taxi=this.vehicles.available("taxi").sort((a,b)=>Math.hypot(a.x-from.x,a.y-from.y)-Math.hypot(b.x-from.x,b.y-from.y))[0];if(!taxi)return null;const ride={id:"ride-"+npcId+"-"+Date.now(),npcId,vehicleId:taxi.id,from:{...from},to:{...to},status:"assigned"};this.#rides.set(ride.id,ride);this.vehicles.update(taxi.id,{status:"in-service"});this.events.emit("transport:taxi-assigned",{...ride});return {...ride}}
 complete(id){const r=this.#rides.get(id);if(!r||r.status!=="assigned")return false;r.status="completed";this.vehicles.update(r.vehicleId,{status:"available",x:r.to.x,y:r.to.y});this.events.emit("transport:taxi-completed",{...r});return true}
 all(){return [...this.#rides.values()].map(r=>({...r,from:{...r.from},to:{...r.to}}))}
 snapshot(){return this.all()}
 restore(items=[]){this.#rides.clear();for(const r of items)this.#rides.set(r.id,{...r,from:{...r.from},to:{...r.to}})}
}
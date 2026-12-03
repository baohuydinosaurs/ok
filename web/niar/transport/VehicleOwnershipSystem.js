export class VehicleOwnershipSystem{
 #owners=new Map();
 constructor(events,vehicles){this.events=events;this.vehicles=vehicles}
 registerOwner(npcId,vehicleId){const v=this.vehicles.get(vehicleId);if(!npcId||!v||this.#owners.has(vehicleId)||v.ownerId)return false;this.#owners.set(vehicleId,npcId);this.vehicles.update(vehicleId,{ownerId:npcId,status:"owned"});this.events.emit("transport:vehicle-owned",{npcId,vehicleId});return true}
 ownedBy(npcId){return [...this.#owners].filter(([,owner])=>owner===npcId).map(([id])=>this.vehicles.get(id)).filter(Boolean)}
 ownerOf(vehicleId){return this.#owners.get(vehicleId)??null}
 snapshot(){return [...this.#owners].map(([vehicleId,npcId])=>({vehicleId,npcId}))}
 restore(items=[]){this.#owners.clear();for(const x of items)this.#owners.set(x.vehicleId,x.npcId)}
}
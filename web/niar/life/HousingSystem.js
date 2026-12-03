export class HousingSystem {
  #homes=new Map();
  constructor(events){this.events=events}
  addHome({id,name,type="apartment",capacity=2,rent=0,ownerId=null}){if(!id||this.#homes.has(id))return false;this.#homes.set(id,{id,name,type,capacity:Math.max(1,Math.trunc(capacity)),rent:Math.max(0,Number(rent)||0),ownerId,residents:[]});this.events.emit("housing:added",this.get(id));return true}
  assign(homeId,npcId){const h=this.#homes.get(homeId);if(!h||!npcId||h.residents.includes(npcId)||h.residents.length>=h.capacity)return false;for(const x of this.#homes.values())x.residents=x.residents.filter(id=>id!==npcId);h.residents.push(npcId);this.events.emit("housing:assigned",{homeId,npcId});return true}
  homeOf(npcId){return [...this.#homes.values()].find(h=>h.residents.includes(npcId))??null}
  get(id){const h=this.#homes.get(id);return h?structuredClone(h):null}
  all(){return [...this.#homes.values()].map(h=>structuredClone(h))}
  snapshot(){return this.all()}
  restore(items=[]){this.#homes.clear();for(const h of items)this.#homes.set(h.id,structuredClone(h))}
}
export class HouseholdSystem {
  #households=new Map();
  constructor(events){this.events=events}
  create({id,name,homeId=null,leaderId=null}){if(!id||this.#households.has(id))return false;this.#households.set(id,{id,name,homeId,leaderId,members:leaderId?[leaderId]:[],sharedFunds:0});this.events.emit("household:created",this.get(id));return true}
  addMember(id,npcId){const h=this.#households.get(id);if(!h||h.members.includes(npcId)||!npcId)return false;h.members.push(npcId);this.events.emit("household:member-added",{householdId:id,npcId});return true}
  contribute(id,amount){const h=this.#households.get(id),v=Number(amount);if(!h||!Number.isFinite(v)||v<=0)return false;h.sharedFunds+=v;return true}
  get(id){const h=this.#households.get(id);return h?structuredClone(h):null}
  all(){return [...this.#households.values()].map(h=>structuredClone(h))}
  snapshot(){return this.all()}
  restore(items=[]){this.#households.clear();for(const h of items)this.#households.set(h.id,structuredClone(h))}
}
export class GroupActivitySystem {
  #activities=new Map();
  constructor(events){this.events=events}
  create({id,title,hostId,capacity=6,kind="social"}){if(!id||!hostId||this.#activities.has(id))return false;const a={id,title,hostId,capacity:Math.max(2,Math.min(30,Math.trunc(capacity))),kind,members:[hostId],status:"open"};this.#activities.set(id,a);this.events.emit("group:created",structuredClone(a));return true}
  join(activityId,personId){const a=this.#activities.get(activityId);if(!a||a.status!=="open"||a.members.includes(personId)||a.members.length>=a.capacity)return false;a.members.push(personId);this.events.emit("group:joined",{activityId,personId,count:a.members.length});return true}
  finish(id){const a=this.#activities.get(id);if(!a||a.status!=="open")return false;a.status="completed";this.events.emit("group:finished",structuredClone(a));return true}
  all(){return [...this.#activities.values()].map(a=>structuredClone(a))}
  snapshot(){return this.all()}
  restore(items=[]){this.#activities.clear();for(const a of items)this.#activities.set(a.id,structuredClone(a))}
}
export class AppointmentSystem {
  #items=new Map();
  constructor(events){this.events=events}
  book({id,npcId,title,day,minute,location="",withNpcId=null}){if(!id||!npcId||!title||this.#items.has(id))return false;this.#items.set(id,{id,npcId,title,day:Math.max(1,Math.trunc(day)),minute:Math.max(0,Math.min(1439,Math.trunc(minute))),location,withNpcId,status:"scheduled"});this.events.emit("appointment:booked",this.get(id));return true}
  tick(day,minute){for(const a of this.#items.values())if(a.status==="scheduled"&&a.day===day&&a.minute<=minute){a.status="due";this.events.emit("appointment:due",structuredClone(a))}}
  forNPC(id){return [...this.#items.values()].filter(a=>a.npcId===id).map(a=>structuredClone(a)).sort((a,b)=>a.day-b.day||a.minute-b.minute)}
  get(id){const a=this.#items.get(id);return a?structuredClone(a):null}
  snapshot(){return [...this.#items.values()].map(a=>structuredClone(a))}
  restore(items=[]){this.#items.clear();for(const a of items)this.#items.set(a.id,structuredClone(a))}
}
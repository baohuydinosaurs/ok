const clamp=n=>Math.max(-100,Math.min(100,Number(n)||0)), key=(a,b)=>[a,b].sort().join("::");
export class RelationshipGraph {
  #edges=new Map();constructor(events){this.events=events}
  get(a,b){return structuredClone(this.#edges.get(key(a,b))??{a,b,affinity:0,trust:0,type:"acquaintance"})}
  change(a,b,{affinity=0,trust=0,type}={}){if(!a||!b||a===b)return false;const k=key(a,b),old=this.#edges.get(k)??{a,b,affinity:0,trust:0,type:"acquaintance"};const next={...old,affinity:clamp(old.affinity+affinity),trust:clamp(old.trust+trust),type:type??old.type};this.#edges.set(k,next);this.events.emit("relationship:changed",structuredClone(next));return true}
  forPerson(id){return [...this.#edges.values()].filter(e=>e.a===id||e.b===id).map(e=>structuredClone(e))}
  snapshot(){return [...this.#edges.values()].map(e=>structuredClone(e))}
  restore(edges=[]){this.#edges.clear();for(const e of edges)this.#edges.set(key(e.a,e.b),{...e,affinity:clamp(e.affinity),trust:clamp(e.trust)})}
}
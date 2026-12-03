export class NPCAnimationSystem {
 constructor(){this.states=new Map()}
 update(npcs,routes,seconds){for(const n of npcs){const moving=routes.get(n.id)?.status==="moving",old=this.states.get(n.id),phase=moving?(old?.phase??0)+Math.max(0,seconds)*8:0;this.states.set(n.id,{state:moving?"walking":"idle",phase:phase%(Math.PI*2),frame:moving?Math.floor(phase/Math.PI)%4:0})}}
 get(id){return {...(this.states.get(id)??{state:"idle",phase:0,frame:0})}}
 snapshot(){return [...this.states.entries()].map(([id,v])=>[id,{...v}])}
 restore(rows=[]){this.states=new Map(rows.map(([id,v])=>[id,{...v}]))}
}
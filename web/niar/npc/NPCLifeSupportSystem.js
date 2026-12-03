import { NPCWellbeingModule } from "./NPCWellbeingModule.js";
// Facade for essential needs; accepts only explicitly injected systems.
export class NPCLifeSupportSystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"life-support"});this.hunger=deps.hunger??null;this.thirst=deps.thirst??null;this.fatigue=deps.fatigue??null;this.health=deps.health??null;this.needs=deps.needs??null}
 assess(npcId){const read=s=>s?.get?.(npcId)??{};const sources={hunger:read(this.hunger),thirst:read(this.thirst),fatigue:read(this.fatigue),health:read(this.health),needs:read(this.needs)};const ranked=Object.entries(sources).map(([name,state])=>({name,urgency:Math.max(0,...Object.entries(state).filter(([k,v])=>k!=="updatedAt"&&typeof v==="number").map(([,v])=>v))})).sort((a,b)=>b.urgency-a.urgency);return {npcId,sources,priority:ranked[0]??null,requiresAttention:ranked.some(x=>x.urgency>=80)}}
}

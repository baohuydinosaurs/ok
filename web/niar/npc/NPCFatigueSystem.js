import { NPCWellbeingModule } from "./NPCWellbeingModule.js";

// accumulate and reduce fatigue for existing resident entities; simulation data only.
export class NPCFatigueSystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"fatigue"})}
 record(npcId,data={},minute=0){return this.set(npcId,data,minute)}
 evaluate(npcId){const state=this.get(npcId);if(!state)return null;return {npcId,domain:"fatigue",state,needsAttention:Object.entries(state).some(([k,v])=>typeof v==="number"&&v>=85&&k!=="updatedAt")}}
}

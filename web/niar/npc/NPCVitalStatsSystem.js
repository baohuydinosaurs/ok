import { NPCWellbeingModule } from "./NPCWellbeingModule.js";

// track bounded vitality, constitution and resilience for existing resident entities; simulation data only.
export class NPCVitalStatsSystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"vital-stats"})}
 record(npcId,data={},minute=0){return this.set(npcId,data,minute)}
 evaluate(npcId){const state=this.get(npcId);if(!state)return null;return {npcId,domain:"vital-stats",state,needsAttention:Object.entries(state).some(([k,v])=>typeof v==="number"&&v>=85&&k!=="updatedAt")}}
}

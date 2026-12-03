import { NPCWellbeingModule } from "./NPCWellbeingModule.js";

// estimate restorative sleep quality for existing resident entities; simulation data only.
export class NPCSleepQualitySystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"sleep-quality"})}
 record(npcId,data={},minute=0){return this.set(npcId,data,minute)}
 evaluate(npcId){const state=this.get(npcId);if(!state)return null;return {npcId,domain:"sleep-quality",state,needsAttention:Object.entries(state).some(([k,v])=>typeof v==="number"&&v>=85&&k!=="updatedAt")}}
}

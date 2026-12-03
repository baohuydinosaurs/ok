import { NPCWellbeingModule } from "./NPCWellbeingModule.js";

// track non-diagnostic simulated health conditions for existing resident entities; simulation data only.
export class NPCHealthConditionSystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"health-condition"})}
 record(npcId,data={},minute=0){return this.set(npcId,data,minute)}
 evaluate(npcId){const state=this.get(npcId);if(!state)return null;return {npcId,domain:"health-condition",state,needsAttention:Object.entries(state).some(([k,v])=>typeof v==="number"&&v>=85&&k!=="updatedAt")}}
}

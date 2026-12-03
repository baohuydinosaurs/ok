import { NPCWellbeingModule } from "./NPCWellbeingModule.js";

// track thirst intensity for existing resident entities; simulation data only.
export class NPCThirstSystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"thirst"})}
 record(npcId,data={},minute=0){return this.set(npcId,data,minute)}
 evaluate(npcId){const state=this.get(npcId);if(!state)return null;return {npcId,domain:"thirst",state,needsAttention:Object.entries(state).some(([k,v])=>typeof v==="number"&&v>=85&&k!=="updatedAt")}}
}

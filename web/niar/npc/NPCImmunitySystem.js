import { NPCWellbeingModule } from "./NPCWellbeingModule.js";

// model abstract resistance modifiers for existing resident entities; simulation data only.
export class NPCImmunitySystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"immunity"})}
 record(npcId,data={},minute=0){return this.set(npcId,data,minute)}
 evaluate(npcId){const state=this.get(npcId);if(!state)return null;return {npcId,domain:"immunity",state,needsAttention:Object.entries(state).some(([k,v])=>typeof v==="number"&&v>=85&&k!=="updatedAt")}}
}

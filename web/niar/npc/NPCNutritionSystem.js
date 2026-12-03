import { NPCWellbeingModule } from "./NPCWellbeingModule.js";

// track abstract nutrition balance for existing resident entities; simulation data only.
export class NPCNutritionSystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"nutrition"})}
 record(npcId,data={},minute=0){return this.set(npcId,data,minute)}
 evaluate(npcId){const state=this.get(npcId);if(!state)return null;return {npcId,domain:"nutrition",state,needsAttention:Object.entries(state).some(([k,v])=>typeof v==="number"&&v>=85&&k!=="updatedAt")}}
}

import { NPCWellbeingModule } from "./NPCWellbeingModule.js";

// track abstract pain intensity and relief for existing resident entities; simulation data only.
export class NPCPainSystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"pain"})}
 record(npcId,data={},minute=0){return this.set(npcId,data,minute)}
 evaluate(npcId){const state=this.get(npcId);if(!state)return null;return {npcId,domain:"pain",state,needsAttention:Object.entries(state).some(([k,v])=>typeof v==="number"&&v>=85&&k!=="updatedAt")}}
}

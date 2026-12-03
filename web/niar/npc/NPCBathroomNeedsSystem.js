import { NPCWellbeingModule } from "./NPCWellbeingModule.js";

// track restroom urgency for existing resident entities; simulation data only.
export class NPCBathroomNeedsSystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"bathroom-needs"})}
 record(npcId,data={},minute=0){return this.set(npcId,data,minute)}
 evaluate(npcId){const state=this.get(npcId);if(!state)return null;return {npcId,domain:"bathroom-needs",state,needsAttention:Object.entries(state).some(([k,v])=>typeof v==="number"&&v>=85&&k!=="updatedAt")}}
}

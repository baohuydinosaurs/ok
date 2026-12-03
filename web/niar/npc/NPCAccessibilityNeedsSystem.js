import { NPCWellbeingModule } from "./NPCWellbeingModule.js";
// track access requirements; simulation data only.
export class NPCAccessibilityNeedsSystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"accessibility-needs"})}
 record(npcId,data={},minute=0){return this.set(npcId,data,minute)}
 evaluate(npcId){const state=this.get(npcId);return state?{npcId,domain:"accessibility-needs",state,needsAttention:Object.entries(state).some(([k,v])=>typeof v==="number"&&v>=85&&k!=="updatedAt")}:null}
}

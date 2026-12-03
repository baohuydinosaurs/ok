import { NPCWellbeingModule } from "./NPCWellbeingModule.js";
// enforce safe bounded wellbeing state transitions; simulation data only.
export class NPCWellbeingRulesSystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"wellbeing-rules"})}
 record(npcId,data={},minute=0){return this.set(npcId,data,minute)}
 evaluate(npcId){const state=this.get(npcId);return state?{npcId,domain:"wellbeing-rules",state,needsAttention:Object.entries(state).some(([k,v])=>typeof v==="number"&&v>=85&&k!=="updatedAt")}:null}
}

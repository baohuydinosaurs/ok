import { NPCWellbeingModule } from "./NPCWellbeingModule.js";
// coordinate simulated emergency states; simulation data only.
export class NPCEmergencyResponseSystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"emergency-response"})}
 record(npcId,data={},minute=0){return this.set(npcId,data,minute)}
 evaluate(npcId){const state=this.get(npcId);return state?{npcId,domain:"emergency-response",state,needsAttention:Object.entries(state).some(([k,v])=>typeof v==="number"&&v>=85&&k!=="updatedAt")}:null}
}

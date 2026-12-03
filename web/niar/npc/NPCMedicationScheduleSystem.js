import { NPCWellbeingModule } from "./NPCWellbeingModule.js";
// schedule fictional in-world care items; simulation data only.
export class NPCMedicationScheduleSystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"medication-schedule"})}
 record(npcId,data={},minute=0){return this.set(npcId,data,minute)}
 evaluate(npcId){const state=this.get(npcId);return state?{npcId,domain:"medication-schedule",state,needsAttention:Object.entries(state).some(([k,v])=>typeof v==="number"&&v>=85&&k!=="updatedAt")}:null}
}

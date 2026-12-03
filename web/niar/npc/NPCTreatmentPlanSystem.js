import { NPCWellbeingModule } from "./NPCWellbeingModule.js";
// track fictional treatment milestones; simulation data only.
export class NPCTreatmentPlanSystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"treatment-plan"})}
 record(npcId,data={},minute=0){return this.set(npcId,data,minute)}
 evaluate(npcId){const state=this.get(npcId);return state?{npcId,domain:"treatment-plan",state,needsAttention:Object.entries(state).some(([k,v])=>typeof v==="number"&&v>=85&&k!=="updatedAt")}:null}
}

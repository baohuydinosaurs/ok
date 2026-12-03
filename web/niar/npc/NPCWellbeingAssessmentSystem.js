import { NPCWellbeingModule } from "./NPCWellbeingModule.js";
// produce transparent simulation-only assessments; simulation data only.
export class NPCWellbeingAssessmentSystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"wellbeing-assessment"})}
 record(npcId,data={},minute=0){return this.set(npcId,data,minute)}
 evaluate(npcId){const state=this.get(npcId);return state?{npcId,domain:"wellbeing-assessment",state,needsAttention:Object.entries(state).some(([k,v])=>typeof v==="number"&&v>=85&&k!=="updatedAt")}:null}
}

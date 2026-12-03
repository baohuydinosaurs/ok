import { NPCWellbeingModule } from "./NPCWellbeingModule.js";
// track resident-defined wellness goals; simulation data only.
export class NPCWellbeingGoalSystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"wellbeing-goal"})}
 record(npcId,data={},minute=0){return this.set(npcId,data,minute)}
 evaluate(npcId){const state=this.get(npcId);return state?{npcId,domain:"wellbeing-goal",state,needsAttention:Object.entries(state).some(([k,v])=>typeof v==="number"&&v>=85&&k!=="updatedAt")}:null}
}

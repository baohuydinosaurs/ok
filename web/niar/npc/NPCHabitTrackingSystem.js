import { NPCWellbeingModule } from "./NPCWellbeingModule.js";
// record recurring self-care habits; simulation data only.
export class NPCHabitTrackingSystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"habit-tracking"})}
 record(npcId,data={},minute=0){return this.set(npcId,data,minute)}
 evaluate(npcId){const state=this.get(npcId);return state?{npcId,domain:"habit-tracking",state,needsAttention:Object.entries(state).some(([k,v])=>typeof v==="number"&&v>=85&&k!=="updatedAt")}:null}
}

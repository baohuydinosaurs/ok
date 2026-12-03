import { NPCWellbeingModule } from "./NPCWellbeingModule.js";
// track abstract mood and wellbeing balance; simulation data only.
export class NPCMentalWellbeingSystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"mental-wellbeing"})}
 record(npcId,data={},minute=0){return this.set(npcId,data,minute)}
 evaluate(npcId){const state=this.get(npcId);return state?{npcId,domain:"mental-wellbeing",state,needsAttention:Object.entries(state).some(([k,v])=>typeof v==="number"&&v>=85&&k!=="updatedAt")}:null}
}

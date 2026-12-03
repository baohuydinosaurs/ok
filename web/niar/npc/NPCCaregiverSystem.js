import { NPCWellbeingModule } from "./NPCWellbeingModule.js";
// coordinate assigned care relationships; simulation data only.
export class NPCCaregiverSystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"caregiver"})}
 record(npcId,data={},minute=0){return this.set(npcId,data,minute)}
 evaluate(npcId){const state=this.get(npcId);return state?{npcId,domain:"caregiver",state,needsAttention:Object.entries(state).some(([k,v])=>typeof v==="number"&&v>=85&&k!=="updatedAt")}:null}
}

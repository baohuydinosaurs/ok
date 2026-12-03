import { NPCWellbeingModule } from "./NPCWellbeingModule.js";
// track fictional care resource availability; simulation data only.
export class NPCMedicalResourceSystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"medical-resource"})}
 record(npcId,data={},minute=0){return this.set(npcId,data,minute)}
 evaluate(npcId){const state=this.get(npcId);return state?{npcId,domain:"medical-resource",state,needsAttention:Object.entries(state).some(([k,v])=>typeof v==="number"&&v>=85&&k!=="updatedAt")}:null}
}

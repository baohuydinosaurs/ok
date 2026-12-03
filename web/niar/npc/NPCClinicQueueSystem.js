import { NPCWellbeingModule } from "./NPCWellbeingModule.js";
// manage bounded clinic waiting lists; simulation data only.
export class NPCClinicQueueSystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"clinic-queue"})}
 record(npcId,data={},minute=0){return this.set(npcId,data,minute)}
 evaluate(npcId){const state=this.get(npcId);return state?{npcId,domain:"clinic-queue",state,needsAttention:Object.entries(state).some(([k,v])=>typeof v==="number"&&v>=85&&k!=="updatedAt")}:null}
}

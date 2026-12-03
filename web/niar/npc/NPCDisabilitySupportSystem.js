import { NPCWellbeingModule } from "./NPCWellbeingModule.js";
// record requested support accommodations; simulation data only.
export class NPCDisabilitySupportSystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"disability-support"})}
 record(npcId,data={},minute=0){return this.set(npcId,data,minute)}
 evaluate(npcId){const state=this.get(npcId);return state?{npcId,domain:"disability-support",state,needsAttention:Object.entries(state).some(([k,v])=>typeof v==="number"&&v>=85&&k!=="updatedAt")}:null}
}

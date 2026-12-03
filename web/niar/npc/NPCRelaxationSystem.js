import { NPCWellbeingModule } from "./NPCWellbeingModule.js";
// record restorative activities; simulation data only.
export class NPCRelaxationSystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"relaxation"})}
 record(npcId,data={},minute=0){return this.set(npcId,data,minute)}
 evaluate(npcId){const state=this.get(npcId);return state?{npcId,domain:"relaxation",state,needsAttention:Object.entries(state).some(([k,v])=>typeof v==="number"&&v>=85&&k!=="updatedAt")}:null}
}

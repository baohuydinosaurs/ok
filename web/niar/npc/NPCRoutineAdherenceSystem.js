import { NPCWellbeingModule } from "./NPCWellbeingModule.js";
// measure planned routine completion; simulation data only.
export class NPCRoutineAdherenceSystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"routine-adherence"})}
 record(npcId,data={},minute=0){return this.set(npcId,data,minute)}
 evaluate(npcId){const state=this.get(npcId);return state?{npcId,domain:"routine-adherence",state,needsAttention:Object.entries(state).some(([k,v])=>typeof v==="number"&&v>=85&&k!=="updatedAt")}:null}
}

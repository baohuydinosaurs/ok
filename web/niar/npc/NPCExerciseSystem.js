import { NPCWellbeingModule } from "./NPCWellbeingModule.js";
// record activity duration and exertion; simulation data only.
export class NPCExerciseSystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"exercise"})}
 record(npcId,data={},minute=0){return this.set(npcId,data,minute)}
 evaluate(npcId){const state=this.get(npcId);return state?{npcId,domain:"exercise",state,needsAttention:Object.entries(state).some(([k,v])=>typeof v==="number"&&v>=85&&k!=="updatedAt")}:null}
}

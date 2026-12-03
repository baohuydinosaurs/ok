import { NPCWellbeingModule } from "./NPCWellbeingModule.js";
// track gradual simulated fitness progress; simulation data only.
export class NPCFitnessProgressSystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"fitness-progress"})}
 record(npcId,data={},minute=0){return this.set(npcId,data,minute)}
 evaluate(npcId){const state=this.get(npcId);return state?{npcId,domain:"fitness-progress",state,needsAttention:Object.entries(state).some(([k,v])=>typeof v==="number"&&v>=85&&k!=="updatedAt")}:null}
}

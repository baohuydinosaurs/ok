import { NPCWellbeingModule } from "./NPCWellbeingModule.js";
// track accumulated stress load; simulation data only.
export class NPCStressLoadSystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"stress-load"})}
 record(npcId,data={},minute=0){return this.set(npcId,data,minute)}
 evaluate(npcId){const state=this.get(npcId);return state?{npcId,domain:"stress-load",state,needsAttention:Object.entries(state).some(([k,v])=>typeof v==="number"&&v>=85&&k!=="updatedAt")}:null}
}

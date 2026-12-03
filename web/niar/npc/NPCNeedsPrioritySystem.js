import { NPCWellbeingModule } from "./NPCWellbeingModule.js";
// rank urgent resident needs; simulation data only.
export class NPCNeedsPrioritySystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"needs-priority"})}
 record(npcId,data={},minute=0){return this.set(npcId,data,minute)}
 evaluate(npcId){const state=this.get(npcId);return state?{npcId,domain:"needs-priority",state,needsAttention:Object.entries(state).some(([k,v])=>typeof v==="number"&&v>=85&&k!=="updatedAt")}:null}
}

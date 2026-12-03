import { NPCWellbeingModule } from "./NPCWellbeingModule.js";
// keep bounded health event history; simulation data only.
export class NPCHealthHistorySystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"health-history"})}
 record(npcId,data={},minute=0){return this.set(npcId,data,minute)}
 evaluate(npcId){const state=this.get(npcId);return state?{npcId,domain:"health-history",state,needsAttention:Object.entries(state).some(([k,v])=>typeof v==="number"&&v>=85&&k!=="updatedAt")}:null}
}

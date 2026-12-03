import { NPCWellbeingModule } from "./NPCWellbeingModule.js";
// aggregate simulation risk factors; simulation data only.
export class NPCHealthRiskSystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"health-risk"})}
 record(npcId,data={},minute=0){return this.set(npcId,data,minute)}
 evaluate(npcId){const state=this.get(npcId);return state?{npcId,domain:"health-risk",state,needsAttention:Object.entries(state).some(([k,v])=>typeof v==="number"&&v>=85&&k!=="updatedAt")}:null}
}

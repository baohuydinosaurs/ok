import { NPCWellbeingModule } from "./NPCWellbeingModule.js";
// track fictional coverage flags and limits; simulation data only.
export class NPCHealthInsuranceSystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"health-coverage"})}
 record(npcId,data={},minute=0){return this.set(npcId,data,minute)}
 evaluate(npcId){const state=this.get(npcId);return state?{npcId,domain:"health-coverage",state,needsAttention:Object.entries(state).some(([k,v])=>typeof v==="number"&&v>=85&&k!=="updatedAt")}:null}
}

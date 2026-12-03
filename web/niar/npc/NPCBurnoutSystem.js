import { NPCWellbeingModule } from "./NPCWellbeingModule.js";
// track prolonged overload and recovery; simulation data only.
export class NPCBurnoutSystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"burnout"})}
 record(npcId,data={},minute=0){return this.set(npcId,data,minute)}
 evaluate(npcId){const state=this.get(npcId);return state?{npcId,domain:"burnout",state,needsAttention:Object.entries(state).some(([k,v])=>typeof v==="number"&&v>=85&&k!=="updatedAt")}:null}
}

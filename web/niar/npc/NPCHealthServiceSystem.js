import { NPCWellbeingModule } from "./NPCWellbeingModule.js";
// track access to in-world services; simulation data only.
export class NPCHealthServiceSystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"health-service"})}
 record(npcId,data={},minute=0){return this.set(npcId,data,minute)}
 evaluate(npcId){const state=this.get(npcId);return state?{npcId,domain:"health-service",state,needsAttention:Object.entries(state).some(([k,v])=>typeof v==="number"&&v>=85&&k!=="updatedAt")}:null}
}

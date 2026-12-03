import { NPCWellbeingModule } from "./NPCWellbeingModule.js";
// track available daily energy; simulation data only.
export class NPCEnergySystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"energy"})}
 record(npcId,data={},minute=0){return this.set(npcId,data,minute)}
 evaluate(npcId){const state=this.get(npcId);return state?{npcId,domain:"energy",state,needsAttention:Object.entries(state).some(([k,v])=>typeof v==="number"&&v>=85&&k!=="updatedAt")}:null}
}

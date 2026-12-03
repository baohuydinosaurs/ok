import { NPCWellbeingModule } from "./NPCWellbeingModule.js";
// record basic in-world aid events; simulation data only.
export class NPCFirstAidSystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"first-aid"})}
 record(npcId,data={},minute=0){return this.set(npcId,data,minute)}
 evaluate(npcId){const state=this.get(npcId);return state?{npcId,domain:"first-aid",state,needsAttention:Object.entries(state).some(([k,v])=>typeof v==="number"&&v>=85&&k!=="updatedAt")}:null}
}

import { NPCWellbeingModule } from "./NPCWellbeingModule.js";
// track short-term exertion reserve; simulation data only.
export class NPCStaminaSystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"stamina"})}
 record(npcId,data={},minute=0){return this.set(npcId,data,minute)}
 evaluate(npcId){const state=this.get(npcId);return state?{npcId,domain:"stamina",state,needsAttention:Object.entries(state).some(([k,v])=>typeof v==="number"&&v>=85&&k!=="updatedAt")}:null}
}

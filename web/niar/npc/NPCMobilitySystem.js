import { NPCWellbeingModule } from "./NPCWellbeingModule.js";
// track movement capability modifiers; simulation data only.
export class NPCMobilitySystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"mobility"})}
 record(npcId,data={},minute=0){return this.set(npcId,data,minute)}
 evaluate(npcId){const state=this.get(npcId);return state?{npcId,domain:"mobility",state,needsAttention:Object.entries(state).some(([k,v])=>typeof v==="number"&&v>=85&&k!=="updatedAt")}:null}
}

import { NPCWellbeingModule } from "./NPCWellbeingModule.js";

// track unmet sleep minutes for existing resident entities; simulation data only.
export class NPCSleepDebtSystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"sleep-debt"})}
 record(npcId,data={},minute=0){return this.set(npcId,data,minute)}
 evaluate(npcId){const state=this.get(npcId);if(!state)return null;return {npcId,domain:"sleep-debt",state,needsAttention:Object.entries(state).some(([k,v])=>typeof v==="number"&&v>=85&&k!=="updatedAt")}}
}

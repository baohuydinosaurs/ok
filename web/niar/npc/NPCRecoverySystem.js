import { NPCWellbeingModule } from "./NPCWellbeingModule.js";

// advance recovery progress over simulation time for existing resident entities; simulation data only.
export class NPCRecoverySystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"recovery"})}
 record(npcId,data={},minute=0){return this.set(npcId,data,minute)}
 evaluate(npcId){const state=this.get(npcId);if(!state)return null;return {npcId,domain:"recovery",state,needsAttention:Object.entries(state).some(([k,v])=>typeof v==="number"&&v>=85&&k!=="updatedAt")}}
}

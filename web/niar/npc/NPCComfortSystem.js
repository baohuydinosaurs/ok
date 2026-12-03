import { NPCWellbeingModule } from "./NPCWellbeingModule.js";

// track environmental comfort for existing resident entities; simulation data only.
export class NPCComfortSystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"comfort"})}
 record(npcId,data={},minute=0){return this.set(npcId,data,minute)}
 evaluate(npcId){const state=this.get(npcId);if(!state)return null;return {npcId,domain:"comfort",state,needsAttention:Object.entries(state).some(([k,v])=>typeof v==="number"&&v>=85&&k!=="updatedAt")}}
}

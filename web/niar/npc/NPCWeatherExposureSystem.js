import { NPCWellbeingModule } from "./NPCWellbeingModule.js";
// track outdoor exposure load; simulation data only.
export class NPCWeatherExposureSystem extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"weather-exposure"})}
 record(npcId,data={},minute=0){return this.set(npcId,data,minute)}
 evaluate(npcId){const state=this.get(npcId);return state?{npcId,domain:"weather-exposure",state,needsAttention:Object.entries(state).some(([k,v])=>typeof v==="number"&&v>=85&&k!=="updatedAt")}:null}
}

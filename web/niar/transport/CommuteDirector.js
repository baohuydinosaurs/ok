export class CommuteDirector{
 #commutes=new Map();
 constructor({clock,entities,employment,housing,planner,events}){Object.assign(this,{clock,entities,employment,housing,planner,events});this.lastKey=""}
 request(npcId,destination){const npc=this.entities.get(npcId);if(!npc)return null;const home=this.housing.homeOf(npcId);const from=npc.position??{x:0,y:0};const to=destination??{x:10,y:5};const route=this.planner.plan(from.nodeId??"home",to.nodeId??"work");const trip={npcId,from:{...from},to:{...to},route,status:"planned",day:this.clock.day};this.#commutes.set(npcId,trip);this.entities.update(npcId,{activity:"commuting"});this.events.emit("transport:commute-planned",{...trip});return {...trip}}
 arrive(npcId){const trip=this.#commutes.get(npcId);if(!trip||trip.status!=="planned")return false;trip.status="arrived";this.entities.update(npcId,{position:{...trip.to},activity:"working"});this.events.emit("transport:commute-arrived",{npcId});return true}
 get(npcId){const t=this.#commutes.get(npcId);return t?{...t}:null}
 all(){return [...this.#commutes.values()].map(t=>({...t}))}
 snapshot(){return this.all()}
 restore(items=[]){this.#commutes.clear();for(const t of items)this.#commutes.set(t.npcId,{...t})}
}
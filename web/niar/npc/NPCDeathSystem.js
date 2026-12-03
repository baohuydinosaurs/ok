export class NPCDeathSystem {
 constructor(entities,events,inheritance){Object.assign(this,{entities,events,inheritance});this.records=[]}
 mark(npcId,minute=0,reason="natural"){const n=this.entities.get(npcId);if(!n||n.kind!=="npc"||n.status==="deceased")return false;this.entities.update(npcId,{status:"deceased",activity:"deceased",deathMinute:minute,deathReason:reason});const r={npcId,minute,reason,age:n.age??18};this.records.push(r);this.inheritance.settle(npcId);this.events?.emit("npc:died",r);return r}
 snapshot(){return this.records.map(r=>({...r}))}
 restore(rows=[]){this.records=rows.map(r=>({...r}))}
}
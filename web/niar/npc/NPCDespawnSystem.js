export class NPCDespawnSystem {
 constructor(entities,events){this.entities=entities;this.events=events;this.records=[]}
 hibernate(id,reason="outside-active-region"){const n=this.entities.get(id);if(!n||n.kind!=="npc"||n.status==="deceased"||n.active===false)return false;this.entities.update(id,{active:false,hibernationReason:reason});this.records.push({id,reason,action:"hibernate"});this.events?.emit("npc:hibernated",{npcId:id,reason});return true}
 wake(id){const n=this.entities.get(id);if(!n||n.kind!=="npc"||n.status==="deceased"||n.active!==false)return false;this.entities.update(id,{active:true,hibernationReason:null});this.records.push({id,action:"wake"});this.events?.emit("npc:woke",{npcId:id});return true}
 snapshot(){return this.records.map(r=>({...r}))}
 restore(rows=[]){this.records=rows.map(r=>({...r}))}
}
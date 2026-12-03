export class NPCMigrationSystem {
 constructor(entities,events){this.entities=entities;this.events=events;this.history=[]}
 move(id,toDistrict,position=null,reason="resident-choice"){const n=this.entities.get(id);if(!n||n.kind!=="npc"||n.status==="deceased"||!toDistrict)return false;const from=n.district??"unspecified";if(from===toDistrict)return false;this.entities.update(id,{district:toDistrict,...(position?{position:{...position}}:{})});const row={npcId:id,from,to:toDistrict,reason};this.history.push(row);this.events?.emit("npc:migrated",row);return row}
 snapshot(){return this.history.map(r=>({...r}))}
 restore(rows=[]){this.history=rows.map(r=>({...r}))}
}
export class NPCLifeStageSystem {
 constructor(entities,events){this.entities=entities;this.events=events;this.stages=new Map()}
 stage(age){return age<2?"infant":age<6?"toddler":age<13?"child":age<18?"teen":age<30?"young-adult":age<60?"adult":age<75?"senior":"elder"}
 update(){for(const n of this.entities.all().filter(x=>x.kind==="npc"&&x.status!=="deceased")){const stage=this.stage(n.age??18);if(this.stages.get(n.id)!==stage){this.stages.set(n.id,stage);this.entities.update(n.id,{lifeStage:stage});this.events?.emit("npc:life-stage",{npcId:n.id,stage,age:n.age??18})}}}
 snapshot(){return [...this.stages.entries()]}
 restore(rows=[]){this.stages=new Map(rows)}
}
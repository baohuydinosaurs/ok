export class NPCDestinationSystem {
 constructor(entities,points,navigation,events){Object.assign(this,{entities,points,navigation,events});this.assignments=new Map();this.cursor=0}
 assign(id,pointId){const npc=this.entities.get(id),p=this.points.all().find(v=>v.id===pointId);if(!npc||npc.status==="deceased"||npc.active===false||!p)return false;const route=this.navigation.setDestination(id,npc.position??{x:0,y:0},{x:p.x,y:p.y});if(!route)return false;this.assignments.set(id,{pointId,name:p.name});this.events?.emit("npc:destination-assigned",{npcId:id,pointId});return {...this.assignments.get(id)}}
 update(){for(const npc of this.entities.all().filter(n=>n.kind==="npc"&&n.status!=="deceased"&&n.active!==false&&n.location?.type!=="interior")){const r=this.navigation.get(npc.id);if(r&&(r.status==="moving"||r.status==="arrived"))continue;const list=this.points.all();if(!list.length)continue;const current=this.assignments.get(npc.id)?.pointId;let choices=list.filter(p=>p.id!==current);if(!choices.length)choices=list;const p=choices[this.cursor++%choices.length];this.assign(npc.id,p.id)}}
 get(id){return {...(this.assignments.get(id)??{})}}
 snapshot(){return {assignments:[...this.assignments.entries()].map(([id,v])=>[id,{...v}]),cursor:this.cursor}}
 restore(v={}){this.assignments=new Map((v.assignments??[]).map(([id,x])=>[id,{...x}]));this.cursor=v.cursor??0}
}
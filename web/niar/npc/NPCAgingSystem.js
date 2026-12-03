export class NPCAgingSystem {
 constructor(entities,events){this.entities=entities;this.events=events;this.lastDay=1;this.origins=new Map()}
 tick(day){for(const n of this.entities.all().filter(x=>x.kind==="npc"&&x.status!=="deceased")){if(!this.origins.has(n.id))this.origins.set(n.id,{age:n.age??18,day:n.birthDay??day});const origin=this.origins.get(n.id),age=origin.age+Math.floor(Math.max(0,day-origin.day)/365);if((n.age??origin.age)!==age){this.entities.update(n.id,{age});this.events?.emit("npc:aged",{npcId:n.id,age})}}this.lastDay=day}
 snapshot(){return {lastDay:this.lastDay,origins:[...this.origins.entries()]}}
 restore(v={}){this.lastDay=v.lastDay??1;this.origins=new Map(v.origins??[])}
}
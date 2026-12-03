export class NPCAgingSystem {
 constructor(entities,events){this.entities=entities;this.events=events;this.lastDay=1}
 tick(day){const years=Math.floor(Math.max(0,day-1)/365);for(const n of this.entities.all().filter(x=>x.kind==="npc"&&x.status!=="deceased")){const base=n.birthAge??n.age??18;if((n.age??base)<base+years){const age=base+years;this.entities.update(n.id,{age});this.events?.emit("npc:aged",{npcId:n.id,age})}}this.lastDay=day}
 snapshot(){return {lastDay:this.lastDay}}
 restore(v={}){this.lastDay=v.lastDay??1}
}
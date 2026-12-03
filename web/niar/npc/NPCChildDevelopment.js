export class NPCChildDevelopment {
 constructor(entities,events){this.entities=entities;this.events=events;this.progress=new Map()}
 tick(day){for(const n of this.entities.all().filter(x=>x.kind==="npc"&&x.status!=="deceased"&&(x.age??18)<18)){const p=this.progress.get(n.id)??{learning:0,social:0,care:0,lastDay:day};const elapsed=Math.max(0,day-p.lastDay);p.learning=Math.min(100,p.learning+elapsed*.08);p.social=Math.min(100,p.social+elapsed*.06);p.care=Math.min(100,p.care+elapsed*.04);p.lastDay=day;this.progress.set(n.id,p);if(n.age>=6&&n.lifeStage!=="child")this.events?.emit("npc:child-stage",{npcId:n.id,age:n.age})}}
 get(id){return {...(this.progress.get(id)??{learning:0,social:0,care:0})}}
 snapshot(){return [...this.progress.entries()].map(([id,p])=>[id,{...p}])}
 restore(rows=[]){this.progress=new Map(rows.map(([id,p])=>[id,{...p}]))}
}
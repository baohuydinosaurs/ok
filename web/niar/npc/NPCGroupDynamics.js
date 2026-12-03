export class NPCGroupDynamics {
 constructor(groups,relationships,events){Object.assign(this,{groups,relationships,events});this.stats=new Map()}
 tick(){for(const g of this.groups.all().filter(x=>x.status==="open")){const old=this.stats.get(g.id)??{cohesion:50,activity:0};const edges=[];for(let i=0;i<g.members.length;i++)for(let j=i+1;j<g.members.length;j++)edges.push(this.relationships.get(g.members[i],g.members[j]).affinity);const avg=edges.length?edges.reduce((a,b)=>a+b,0)/edges.length:0;const s={cohesion:Math.max(0,Math.min(100,50+avg/2)),activity:old.activity+1};this.stats.set(g.id,s);if(Math.abs(s.cohesion-old.cohesion)>=15)this.events?.emit("group:cohesion-changed",{groupId:g.id,...s})}}
 get(id){return {...(this.stats.get(id)??{cohesion:50,activity:0})}}
 snapshot(){return [...this.stats.entries()].map(([id,s])=>[id,{...s}])}
 restore(rows=[]){this.stats=new Map(rows.map(([id,s])=>[id,{...s}]))}
}
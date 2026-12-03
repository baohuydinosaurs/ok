export class NPCUnemploymentSystem {
 constructor(entities,employment,events){Object.assign(this,{entities,employment,events});this.records=new Map()}
 update(){const people=this.entities.all().filter(n=>n.kind==="npc"&&n.status!=="deceased"&&(n.age??18)>=18);for(const n of people){const employed=!!this.employment.get(n.id);const old=this.records.get(n.id);const row={employed,jobTitle:this.employment.get(n.id)?.title??null,sinceDay:old?.employed===employed?old.sinceDay:null};if(old?.employed!==employed){row.sinceDay=0;this.events?.emit(employed?"npc:employed":"npc:unemployed",{npcId:n.id})}this.records.set(n.id,row)}return this.report()}
 report(){const people=this.entities.all().filter(n=>n.kind==="npc"&&n.status!=="deceased"&&(n.age??18)>=18),rows=people.map(n=>this.records.get(n.id)??{employed:!!this.employment.get(n.id)}),adults=people.length,unemployed=rows.filter(r=>!r.employed).length;return {adults,employed:rows.filter(r=>r.employed).length,unemployed,rate:adults?unemployed/adults:0}}
 snapshot(){return [...this.records.entries()].map(([id,r])=>[id,{...r}])}
 restore(rows=[]){this.records=new Map(rows.map(([id,r])=>[id,{...r}]))}
}
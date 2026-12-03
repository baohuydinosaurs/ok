export class NPCHealthSimulation {
 constructor(entities,events){this.entities=entities;this.events=events;this.records=new Map()}
 tick(day){for(const n of this.entities.all().filter(x=>x.kind==="npc"&&x.status!=="deceased")){const needs=n.needs??{},average=["hunger","thirst","energy","hygiene"].reduce((s,k)=>s+(Number(needs[k])||0),0)/4,old=this.records.get(n.id)??{wellness:75,risk:0,lastDay:day};const elapsed=Math.max(0,day-old.lastDay),risk=average<25?Math.min(100,old.risk+elapsed*.8):Math.max(0,old.risk-elapsed*.25),wellness=Math.max(0,Math.min(100,average*.65+(100-risk)*.35));const row={wellness,risk,lastDay:day,status:wellness<30?"poor":wellness<60?"fair":"good"};this.records.set(n.id,row);if(row.status!==old.status)this.events?.emit("npc:wellness-changed",{npcId:n.id,...row})}}
 get(id){return {...(this.records.get(id)??{wellness:75,risk:0,status:"unknown"})}}
 snapshot(){return [...this.records.entries()].map(([id,r])=>[id,{...r}])}
 restore(rows=[]){this.records=new Map(rows.map(([id,r])=>[id,{...r}]))}
}
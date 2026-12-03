export class NPCLifeMilestoneSystem {
 constructor(events){this.events=events;this.items=new Map()}
 record(personId,type,title,minute=0){if(!personId||!type)return false;const rows=this.items.get(personId)??[];if(rows.some(x=>x.type===type))return false;const m={id:"milestone-"+personId+"-"+type,personId,type,title,minute};rows.push(m);this.items.set(personId,rows);this.events?.emit("npc:milestone",{...m});return {...m}}
 forPerson(id){return (this.items.get(id)??[]).map(x=>({...x}))}
 snapshot(){return [...this.items.entries()].map(([id,rows])=>[id,rows.map(x=>({...x}))])}
 restore(rows=[]){this.items=new Map(rows.map(([id,list])=>[id,list.map(x=>({...x}))]))}
}
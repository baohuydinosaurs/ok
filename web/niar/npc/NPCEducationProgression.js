export class NPCEducationProgression {
 constructor(entities,events){this.entities=entities;this.events=events;this.records=new Map()}
 enroll(id,program="cơ bản"){const n=this.entities.get(id);if(!n||n.status==="deceased"||(n.age??0)<5||(n.age??0)>25)return false;const r=this.records.get(id)??{program,progress:0,completed:[]};r.program=program;this.records.set(id,r);this.events?.emit("education:enrolled",{npcId:id,program});return {...r}}
 advance(id,amount=1){const r=this.records.get(id);if(!r)return false;r.progress=Math.min(100,r.progress+Math.max(0,amount));if(r.progress>=100&&!r.completed.includes(r.program)){r.completed.push(r.program);this.events?.emit("education:completed",{npcId:id,program:r.program})}return {...r,completed:[...r.completed]}}
 get(id){const r=this.records.get(id);return r?{...r,completed:[...r.completed]}:null}
 snapshot(){return [...this.records.entries()].map(([id,r])=>[id,{...r,completed:[...r.completed]}])}
 restore(rows=[]){this.records=new Map(rows.map(([id,r])=>[id,{...r,completed:[...r.completed]}]))}
}
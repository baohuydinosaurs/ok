export class NPCBiographySystem {
 constructor(entities,memories){this.entities=entities;this.memories=memories;this.entries=new Map()}
 ensure(id){if(this.entries.has(id))return this.get(id);const n=this.entities.get(id);if(!n)return null;const row={npcId:id,origin:n.district??"central",bornDay:n.bornDay??1,summary:(n.name??"Cư dân")+" bắt đầu cuộc sống tại "+(n.district??"khu trung tâm")+".",chapters:[]};this.entries.set(id,row);return this.get(id)}
 addChapter(id,title,detail,day=1){if(!this.ensure(id))return false;const r=this.entries.get(id);r.chapters.push({title:String(title).slice(0,80),detail:String(detail).slice(0,240),day:Math.max(1,day)});if(r.chapters.length>100)r.chapters.shift();return true}
 get(id){const r=this.entries.get(id);return r?{...r,chapters:r.chapters.map(x=>({...x}))}:null}
 snapshot(){return [...this.entries.values()].map(x=>({...x,chapters:x.chapters.map(c=>({...c}))}))}
 restore(rows=[]){this.entries=new Map(rows.map(x=>[x.npcId,{...x,chapters:(x.chapters??[]).map(c=>({...c}))}]))}
}
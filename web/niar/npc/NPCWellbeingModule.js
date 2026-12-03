// Shared bounded state primitive for Batch 20 wellbeing modules.
const clamp=(v,min=0,max=100)=>Math.max(min,Math.min(max,Number(v)||0));
const copy=v=>v==null?v:JSON.parse(JSON.stringify(v));
export class NPCWellbeingModule {
 constructor({key="wellbeing",events=null,clock=null,maxRecords=1000,...deps}={}){this.key=key;this.events=events;this.clock=clock;this.deps=deps;this.maxRecords=Math.max(1,Math.min(1000,Number(maxRecords)||1000));this.records=new Map();this.sequence=0}
 ensure(npcId,defaults={}){if(npcId==null)return null;if(!this.records.has(npcId)){if(this.records.size>=this.maxRecords)return null;this.records.set(npcId,{npcId,...copy(defaults),updatedAt:0,revision:0})}return copy(this.records.get(npcId))}
 get(npcId){return copy(this.records.get(npcId)??null)}
 set(npcId,patch={},minute=0){if(npcId==null||!patch||typeof patch!=="object")return null;const current=this.records.get(npcId)??this.ensure(npcId);if(!current)return null;const next={...current,...copy(patch),npcId,updatedAt:Math.max(0,Number(minute)||0),revision:(current.revision||0)+1};this.records.set(npcId,next);this.events?.emit?.("npc:wellbeing-change",{npcId,module:this.key,state:copy(next)});return copy(next)}
 adjust(npcId,field,delta,{min=0,max=100,minute=0}={}){const current=this.records.get(npcId)??this.ensure(npcId);if(!current)return null;return this.set(npcId,{[field]:clamp((current[field]??0)+Number(delta||0),min,max)},minute)}
 remove(npcId){return this.records.delete(npcId)}
 tick(minutes=1){const elapsed=Math.max(0,Math.min(1440,Number(minutes)||0));return elapsed}
 snapshot(){return {key:this.key,sequence:this.sequence,records:[...this.records].map(([id,v])=>[id,copy(v)])}}
 restore(state={}){const rows=Array.isArray(state)?state:(state.records??[]);this.records=new Map(rows.slice(0,this.maxRecords).map(([id,v])=>[id,copy(v)]));this.sequence=Number(state.sequence)||0;return this.records.size}
}

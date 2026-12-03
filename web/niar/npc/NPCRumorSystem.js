// Stores bounded rumor records with source and confidence.
const clamp=v=>Math.max(0,Math.min(100,Number(v)||0));
export class NPCRumorSystem {
 constructor(deps={}){this.rows=new Map();this.items=[];this.seq=0;this.clock=deps.clock??null;this.events=deps.events??null;Object.assign(this,deps)}
  create(data={}){const item={id:'rumor-'+(++this.seq),text:String(data.text??'').slice(0,240),sourceId:data.sourceId??null,subjectId:data.subjectId??null,confidence:clamp(data.confidence??25),minute:Number(data.minute)||0};this.items.push(item);if(this.items.length>500)this.items.shift();return {...item}}
 about(npcId){return this.items.filter(x=>x.subjectId===npcId).map(x=>({...x}))}
 get(id){const v=this.rows.get(id);return Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v??null}
 snapshot(){return {rows:[...this.rows].map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]),items:this.items.map(x=>({...x})),seq:this.seq}}
 restore(s={}){const rows=Array.isArray(s)?s:(s.rows??[]);this.rows=new Map(rows.map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]));this.items=(s.items??[]).map(x=>({...x}));this.seq=s.seq??0}
}

// Stores bounded chronological social interaction history.
const clamp=v=>Math.max(0,Math.min(100,Number(v)||0));
export class NPCInteractionHistorySystem {
 constructor(deps={}){this.rows=new Map();this.items=[];this.seq=0;this.clock=deps.clock??null;this.events=deps.events??null;Object.assign(this,deps)}
  record(npcId,entry={}){const a=this.rows.get(npcId)??[];a.push({type:String(entry.type??'interaction'),otherId:entry.otherId??null,outcome:String(entry.outcome??'neutral'),minute:Number(entry.minute)||0});if(a.length>100)a.shift();this.rows.set(npcId,a);return a.length}
 recent(id,limit=10){return (this.get(id)??[]).slice(-Math.max(1,Math.min(50,limit))).map(x=>({...x}))}
 get(id){const v=this.rows.get(id);return Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v??null}
 snapshot(){return {rows:[...this.rows].map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]),items:this.items.map(x=>({...x})),seq:this.seq}}
 restore(s={}){const rows=Array.isArray(s)?s:(s.rows??[]);this.rows=new Map(rows.map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]));this.items=(s.items??[]).map(x=>({...x}));this.seq=s.seq??0}
}

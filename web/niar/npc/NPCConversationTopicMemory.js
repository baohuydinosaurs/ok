// Remembers topics discussed between a pair of residents.
const clamp=v=>Math.max(0,Math.min(100,Number(v)||0));
export class NPCConversationTopicMemory {
 constructor(deps={}){this.rows=new Map();this.items=[];this.seq=0;this.clock=deps.clock??null;this.events=deps.events??null;Object.assign(this,deps)}
 key(a,b){return [String(a),String(b)].sort().join('|')}
  record(a,b,topic,minute=0){const k=this.key(a,b),list=this.rows.get(k)??[];list.push({topic:String(topic).slice(0,80),minute:Number(minute)||0});if(list.length>50)list.shift();this.rows.set(k,list);return list.length}
 recent(a,b){return (this.get(this.key(a,b))??[]).map(x=>({...x}))}
 get(id){const v=this.rows.get(id);return Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v??null}
 snapshot(){return {rows:[...this.rows].map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]),items:this.items.map(x=>({...x})),seq:this.seq}}
 restore(s={}){const rows=Array.isArray(s)?s:(s.rows??[]);this.rows=new Map(rows.map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]));this.items=(s.items??[]).map(x=>({...x}));this.seq=s.seq??0}
}

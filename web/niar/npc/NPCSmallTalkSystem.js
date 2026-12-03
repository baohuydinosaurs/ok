// Suggests low-stakes conversation starters from shared context.
const clamp=v=>Math.max(0,Math.min(100,Number(v)||0));
export class NPCSmallTalkSystem {
 constructor(deps={}){this.rows=new Map();this.items=[];this.seq=0;this.clock=deps.clock??null;this.events=deps.events??null;Object.assign(this,deps)}
  suggest(a,b,context={}){const shared=(context.sharedInterests??[]).slice(0,3);return shared.length?shared.map(x=>'Hỏi về '+x):['Hỏi thăm hôm nay','Trò chuyện về thời tiết','Hỏi về công việc']}
 start(a,b,context={}){return this.suggest(a,b,context)[0]}
 get(id){const v=this.rows.get(id);return Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v??null}
 snapshot(){return {rows:[...this.rows].map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]),items:this.items.map(x=>({...x})),seq:this.seq}}
 restore(s={}){const rows=Array.isArray(s)?s:(s.rows??[]);this.rows=new Map(rows.map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]));this.items=(s.items??[]).map(x=>({...x}));this.seq=s.seq??0}
}

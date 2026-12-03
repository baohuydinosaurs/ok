// Creates apology records and acceptance outcomes.
const clamp=v=>Math.max(0,Math.min(100,Number(v)||0));
export class NPCApologySystem {
 constructor(deps={}){this.rows=new Map();this.items=[];this.seq=0;this.clock=deps.clock??null;this.events=deps.events??null;Object.assign(this,deps)}
  apologize(from,to,conflictId,accepted=false){const v={from,to,conflictId,accepted:!!accepted,minute:Number(this.clock?.minuteOfDay)||0};const a=this.rows.get(from)??[];a.push(v);this.rows.set(from,a.slice(-30));this.events?.emit('npc:apology',v);return {...v}}
 history(id){return (this.get(id)??[]).map(x=>({...x}))}
 get(id){const v=this.rows.get(id);return Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v??null}
 snapshot(){return {rows:[...this.rows].map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]),items:this.items.map(x=>({...x})),seq:this.seq}}
 restore(s={}){const rows=Array.isArray(s)?s:(s.rows??[]);this.rows=new Map(rows.map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]));this.items=(s.items??[]).map(x=>({...x}));this.seq=s.seq??0}
}

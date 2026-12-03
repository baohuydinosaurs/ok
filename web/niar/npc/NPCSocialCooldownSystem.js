// Prevents repeated social actions firing too frequently.
const clamp=v=>Math.max(0,Math.min(100,Number(v)||0));
export class NPCSocialCooldownSystem {
 constructor(deps={}){this.rows=new Map();this.items=[];this.seq=0;this.clock=deps.clock??null;this.events=deps.events??null;Object.assign(this,deps)}
 key(a,b,extra=''){return [String(a),String(b)].sort().join('|')+'|'+extra}
 start(a,b,action,minutes=10){this.rows.set(this.key(a,b,action),Math.max(1,Math.min(1440,Number(minutes)||10)));return true}
 ready(a,b,action){return !this.rows.has(this.key(a,b,action))}
 get(id){const v=this.rows.get(id);return Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v??null}
 snapshot(){return {rows:[...this.rows].map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]),items:this.items.map(x=>({...x})),seq:this.seq}}
 restore(s={}){const rows=Array.isArray(s)?s:(s.rows??[]);this.rows=new Map(rows.map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]));this.items=(s.items??[]).map(x=>({...x}));this.seq=s.seq??0}
}

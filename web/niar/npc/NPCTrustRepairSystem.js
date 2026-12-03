// Repairs trust after apologies or restitution.
const clamp=v=>Math.max(0,Math.min(100,Number(v)||0));
export class NPCTrustRepairSystem {
 constructor(deps={}){this.rows=new Map();this.items=[];this.seq=0;this.clock=deps.clock??null;this.events=deps.events??null;Object.assign(this,deps)}
 key(a,b,extra=''){return [String(a),String(b)].sort().join('|')+'|'+extra}
 repair(a,b,action='apology'){const k=this.key(a,b),v=clamp((this.rows.get(k)??0)+(action==='restitution'?15:10));this.rows.set(k,v);return v}
 score(a,b){return this.rows.get(this.key(a,b))??0}
 get(id){const v=this.rows.get(id);return Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v??null}
 snapshot(){return {rows:[...this.rows].map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]),items:this.items.map(x=>({...x})),seq:this.seq}}
 restore(s={}){const rows=Array.isArray(s)?s:(s.rows??[]);this.rows=new Map(rows.map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]));this.items=(s.items??[]).map(x=>({...x}));this.seq=s.seq??0}
}

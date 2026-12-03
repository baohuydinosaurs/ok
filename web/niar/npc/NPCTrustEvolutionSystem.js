// Changes bilateral trust scores from explicit interaction outcomes.
const clamp=v=>Math.max(0,Math.min(100,Number(v)||0));
export class NPCTrustEvolutionSystem {
 constructor(deps={}){this.rows=new Map();this.items=[];this.seq=0;this.clock=deps.clock??null;this.events=deps.events??null;Object.assign(this,deps)}
 key(a,b,extra=''){return [String(a),String(b)].sort().join('|')+'|'+extra}
 adjust(a,b,delta=0,reason='interaction'){const k=this.key(a,b),v=clamp((this.rows.get(k)?.value??50)+Number(delta));this.rows.set(k,{a,b,value:v,reason:String(reason),updatedAt:Date.now()});return v}
 getTrust(a,b){return this.rows.get(this.key(a,b))?.value??50}
 get(id){const v=this.rows.get(id);return Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v??null}
 snapshot(){return {rows:[...this.rows].map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]),items:this.items.map(x=>({...x})),seq:this.seq}}
 restore(s={}){const rows=Array.isArray(s)?s:(s.rows??[]);this.rows=new Map(rows.map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]));this.items=(s.items??[]).map(x=>({...x}));this.seq=s.seq??0}
}

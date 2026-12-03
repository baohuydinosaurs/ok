// Flags textual inconsistencies against supplied facts, not biometric lie detection.
const clamp=v=>Math.max(0,Math.min(100,Number(v)||0));
export class NPCDeceptionDetectionSystem {
 constructor(deps={}){this.rows=new Map();this.items=[];this.seq=0;this.clock=deps.clock??null;this.events=deps.events??null;Object.assign(this,deps)}
  check(claim={},facts=[]){const text=String(claim.text??'').toLowerCase();const conflicts=facts.filter(f=>f&&text.includes(String(f.term??'').toLowerCase())&&f.contradicts);return {inconsistent:conflicts.length>0,conflicts:conflicts.slice(0,5).map(x=>String(x.term))}}
 confidence(result){return result.inconsistent?70:20}
 get(id){const v=this.rows.get(id);return Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v??null}
 snapshot(){return {rows:[...this.rows].map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]),items:this.items.map(x=>({...x})),seq:this.seq}}
 restore(s={}){const rows=Array.isArray(s)?s:(s.rows??[]);this.rows=new Map(rows.map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]));this.items=(s.items??[]).map(x=>({...x}));this.seq=s.seq??0}
}

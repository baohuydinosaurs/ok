// Adds evidence-based verification status to rumors.
const clamp=v=>Math.max(0,Math.min(100,Number(v)||0));
export class NPCRumorVerificationSystem {
 constructor(deps={}){this.rows=new Map();this.items=[];this.seq=0;this.clock=deps.clock??null;this.events=deps.events??null;Object.assign(this,deps)}
  verify(id,evidence={}){const r=this.rows.get(id)??{id,status:'unverified',evidence:[]};r.evidence.push({note:String(evidence.note??'').slice(0,160),supports:!!evidence.supports});r.status=r.evidence.some(x=>x.supports)?'supported':r.evidence.length>1?'disputed':'unverified';this.rows.set(id,r);return {...r,evidence:r.evidence.map(x=>({...x}))}}
 getStatus(id){return this.get(id)?.status??'unverified'}
 get(id){const v=this.rows.get(id);return Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v??null}
 snapshot(){return {rows:[...this.rows].map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]),items:this.items.map(x=>({...x})),seq:this.seq}}
 restore(s={}){const rows=Array.isArray(s)?s:(s.rows??[]);this.rows=new Map(rows.map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]));this.items=(s.items??[]).map(x=>({...x}));this.seq=s.seq??0}
}

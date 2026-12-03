// Calculates social standing independently of job rank.
const clamp=v=>Math.max(0,Math.min(100,Number(v)||0));
export class NPCStatusDynamicsSystem {
 constructor(deps={}){this.rows=new Map();this.items=[];this.seq=0;this.clock=deps.clock??null;this.events=deps.events??null;Object.assign(this,deps)}
  evaluate(npcId,signals={}){const score=clamp((signals.reputation??50)*.5+(signals.contribution??50)*.3+(signals.trust??50)*.2);const status=score>=80?'respected':score>=60?'recognized':score>=35?'ordinary':'outsider';const v={score,status};this.rows.set(npcId,v);return {...v}}
 getStatus(id){return this.get(id)?.status??'ordinary'}
 get(id){const v=this.rows.get(id);return Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v??null}
 snapshot(){return {rows:[...this.rows].map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]),items:this.items.map(x=>({...x})),seq:this.seq}}
 restore(s={}){const rows=Array.isArray(s)?s:(s.rows??[]);this.rows=new Map(rows.map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]));this.items=(s.items??[]).map(x=>({...x}));this.seq=s.seq??0}
}

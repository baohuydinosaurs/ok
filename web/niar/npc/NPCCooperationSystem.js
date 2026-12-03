// Creates cooperative tasks and records contributions.
const clamp=v=>Math.max(0,Math.min(100,Number(v)||0));
export class NPCCooperationSystem {
 constructor(deps={}){this.rows=new Map();this.items=[];this.seq=0;this.clock=deps.clock??null;this.events=deps.events??null;Object.assign(this,deps)}
  create(id,participants=[]){const v={id,participants:[...new Set(participants)].slice(0,20),contributions:{},complete:false};this.rows.set(id,v);return {...v}}
 contribute(id,npcId,value=1){const v=this.rows.get(id);if(!v)return false;v.contributions[npcId]=(v.contributions[npcId]??0)+Math.max(0,Number(value));return {...v,contributions:{...v.contributions}}}
 get(id){const v=this.rows.get(id);return Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v??null}
 snapshot(){return {rows:[...this.rows].map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]),items:this.items.map(x=>({...x})),seq:this.seq}}
 restore(s={}){const rows=Array.isArray(s)?s:(s.rows??[]);this.rows=new Map(rows.map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]));this.items=(s.items??[]).map(x=>({...x}));this.seq=s.seq??0}
}

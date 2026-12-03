// Maintains group conversation participants.
const clamp=v=>Math.max(0,Math.min(100,Number(v)||0));
export class NPCGroupConversationSystem {
 constructor(deps={}){this.rows=new Map();this.items=[];this.seq=0;this.clock=deps.clock??null;this.events=deps.events??null;Object.assign(this,deps)}
  join(id,npcId){const a=this.rows.get(id)??[];if(!a.includes(npcId)&&a.length<12)a.push(npcId);this.rows.set(id,a);return [...a]}
 leave(id,npcId){const a=(this.get(id)??[]).filter(x=>x!==npcId);this.rows.set(id,a);return [...a]}
 get(id){const v=this.rows.get(id);return Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v??null}
 snapshot(){return {rows:[...this.rows].map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]),items:this.items.map(x=>({...x})),seq:this.seq}}
 restore(s={}){const rows=Array.isArray(s)?s:(s.rows??[]);this.rows=new Map(rows.map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]));this.items=(s.items??[]).map(x=>({...x}));this.seq=s.seq??0}
}

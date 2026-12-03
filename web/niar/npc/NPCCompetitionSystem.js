// Tracks friendly competitions and standings.
const clamp=v=>Math.max(0,Math.min(100,Number(v)||0));
export class NPCCompetitionSystem {
 constructor(deps={}){this.rows=new Map();this.items=[];this.seq=0;this.clock=deps.clock??null;this.events=deps.events??null;Object.assign(this,deps)}
  record(eventId,npcId,score){const v=this.rows.get(eventId)??[];v.push({npcId,score:Number(score)||0});v.sort((a,b)=>b.score-a.score);this.rows.set(eventId,v.slice(0,50));return this.get(eventId)}
 leader(eventId){return this.get(eventId)?.[0]??null}
 get(id){const v=this.rows.get(id);return Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v??null}
 snapshot(){return {rows:[...this.rows].map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]),items:this.items.map(x=>({...x})),seq:this.seq}}
 restore(s={}){const rows=Array.isArray(s)?s:(s.rows??[]);this.rows=new Map(rows.map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]));this.items=(s.items??[]).map(x=>({...x}));this.seq=s.seq??0}
}

// Adapts voice delivery style to mood without synthesizing audio.
const clamp=v=>Math.max(0,Math.min(100,Number(v)||0));
export class NPCVoiceStyleDynamicsSystem {
 constructor(deps={}){this.rows=new Map();this.items=[];this.seq=0;this.clock=deps.clock??null;this.events=deps.events??null;Object.assign(this,deps)}
  evaluate(npcId){const e=this.emotions?.get(npcId)??{};return {volume:e.anger>70?'strong':'normal',pace:e.stress>70?'quick':e.sadness>70?'slow':'steady',warmth:e.happiness>65?'warm':'reserved'}}
 style(npcId){return this.evaluate(npcId)}
 get(id){const v=this.rows.get(id);return Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v??null}
 snapshot(){return {rows:[...this.rows].map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]),items:this.items.map(x=>({...x})),seq:this.seq}}
 restore(s={}){const rows=Array.isArray(s)?s:(s.rows??[]);this.rows=new Map(rows.map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]));this.items=(s.items??[]).map(x=>({...x}));this.seq=s.seq??0}
}

// Context-aware deterministic dialogue assembly from social context and emotion.
const clamp=v=>Math.max(0,Math.min(100,Number(v)||0));
export class NPCAdvancedDialogueSystem {
 constructor(deps={}){this.rows=new Map();this.items=[];this.seq=0;this.clock=deps.clock??null;this.events=deps.events??null;Object.assign(this,deps)}
  compose(npcId,context={}){const e=this.emotions?.get(npcId)??{};const prefix=e.stress>70?'Tôi đang hơi căng thẳng. ':e.happiness>75?'Hôm nay tôi khá vui. ':'';const text=String(context.text??context.prompt??'').slice(0,240);return {npcId,text:prefix+(text||'Chào bạn.'),tone:e.anger>60?'tense':'neutral',context:String(context.topic??'general')}}
 respond(npcId,context={}){return this.compose(npcId,context)}
 get(id){const v=this.rows.get(id);return Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v??null}
 snapshot(){return {rows:[...this.rows].map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]),items:this.items.map(x=>({...x})),seq:this.seq}}
 restore(s={}){const rows=Array.isArray(s)?s:(s.rows??[]);this.rows=new Map(rows.map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]));this.items=(s.items??[]).map(x=>({...x}));this.seq=s.seq??0}
}

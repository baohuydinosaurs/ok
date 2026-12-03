// Ranks response intents using current emotional state.
const clamp=v=>Math.max(0,Math.min(100,Number(v)||0));
export class NPCDialogueResponseSystem {
 constructor(deps={}){this.rows=new Map();this.items=[];this.seq=0;Object.assign(this,deps)}
  choose(npcId,options=[]){const e=this.emotions?.get(npcId)??{};const ranked=options.map(o=>({option:o,score:Number(o.baseScore??0)+(e.stress>70&&o.calm?20:0)+(e.anger>60&&o.apologetic?15:0)})).sort((a,b)=>b.score-a.score);return ranked[0]?.option??null}
 rank(npcId,options=[]){return options.map(o=>({option:o,score:Number(o.baseScore??0)})).sort((a,b)=>b.score-a.score)}
 get(id){const v=this.rows.get(id);return Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v??null}
 snapshot(){return {rows:[...this.rows].map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]),items:this.items.map(x=>({...x})),seq:this.seq}}
 restore(s={}){const rows=Array.isArray(s)?s:(s.rows??[]);this.rows=new Map(rows.map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]));this.items=(s.items??[]).map(x=>({...x}));this.seq=s.seq??0}
}

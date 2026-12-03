// Maintains a short rolling context for each NPC conversation.
const clamp=v=>Math.max(0,Math.min(100,Number(v)||0));
export class NPCDialogueContextSystem {
 constructor(deps={}){this.rows=new Map();this.items=[];this.seq=0;this.clock=deps.clock??null;this.events=deps.events??null;Object.assign(this,deps)}
  push(npcId,line){const a=this.rows.get(npcId)??[];a.push({text:String(line).slice(0,240),minute:Number(this.clock?.minuteOfDay)||0});if(a.length>20)a.shift();this.rows.set(npcId,a);return a.length}
 getContext(npcId){return (this.get(npcId)??[]).map(x=>({...x}))}
 get(id){const v=this.rows.get(id);return Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v??null}
 snapshot(){return {rows:[...this.rows].map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]),items:this.items.map(x=>({...x})),seq:this.seq}}
 restore(s={}){const rows=Array.isArray(s)?s:(s.rows??[]);this.rows=new Map(rows.map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]));this.items=(s.items??[]).map(x=>({...x}));this.seq=s.seq??0}
}

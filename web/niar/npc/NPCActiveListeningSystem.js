// Records listening cues and summarizes what a speaker said.
const clamp=v=>Math.max(0,Math.min(100,Number(v)||0));
export class NPCActiveListeningSystem {
 constructor(deps={}){this.rows=new Map();this.items=[];this.seq=0;this.clock=deps.clock??null;this.events=deps.events??null;Object.assign(this,deps)}
  listen(listenerId,speakerId,text){const item={listenerId,speakerId,text:String(text).slice(0,240),acknowledged:false};this.rows.set(listenerId,item);return {...item}}
 acknowledge(listenerId){const x=this.rows.get(listenerId);if(!x)return false;x.acknowledged=true;return {...x}}
 get(id){const v=this.rows.get(id);return Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v??null}
 snapshot(){return {rows:[...this.rows].map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]),items:this.items.map(x=>({...x})),seq:this.seq}}
 restore(s={}){const rows=Array.isArray(s)?s:(s.rows??[]);this.rows=new Map(rows.map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]));this.items=(s.items??[]).map(x=>({...x}));this.seq=s.seq??0}
}

// Tracks public reputation and its causes.
const clamp=v=>Math.max(0,Math.min(100,Number(v)||0));
export class NPCSocialReputationSystem {
 constructor(deps={}){this.rows=new Map();this.items=[];this.seq=0;this.clock=deps.clock??null;this.events=deps.events??null;Object.assign(this,deps)}
  change(npcId,delta,reason='community'){const v=this.rows.get(npcId)??{score:50,events:[]};v.score=clamp(v.score+Number(delta));v.events.push({delta:Number(delta),reason:String(reason),at:Date.now()});if(v.events.length>50)v.events.shift();this.rows.set(npcId,v);return {...v,events:v.events.map(x=>({...x}))}}
 getScore(id){return this.get(id)?.score??50}
 get(id){const v=this.rows.get(id);return Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v??null}
 snapshot(){return {rows:[...this.rows].map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]),items:this.items.map(x=>({...x})),seq:this.seq}}
 restore(s={}){const rows=Array.isArray(s)?s:(s.rows??[]);this.rows=new Map(rows.map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]));this.items=(s.items??[]).map(x=>({...x}));this.seq=s.seq??0}
}

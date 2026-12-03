// Stores and checks personal social boundaries.
const clamp=v=>Math.max(0,Math.min(100,Number(v)||0));
export class NPCBoundarySystem {
 constructor(deps={}){this.rows=new Map();this.items=[];this.seq=0;this.clock=deps.clock??null;this.events=deps.events??null;Object.assign(this,deps)}
  set(npcId,b={}){const v={touch:!!b.touch,topics:(b.topics??[]).map(String).slice(0,20),distance:b.distance??'normal'};this.rows.set(npcId,v);return {...v}}
 allows(npcId,action,topic=''){const b=this.get(npcId);if(!b)return true;if(action==='touch'&&!b.touch)return false;if(action==='discuss_topic'&&b.topics.includes(topic))return false;return true}
 get(id){const v=this.rows.get(id);return Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v??null}
 snapshot(){return {rows:[...this.rows].map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]),items:this.items.map(x=>({...x})),seq:this.seq}}
 restore(s={}){const rows=Array.isArray(s)?s:(s.rows??[]);this.rows=new Map(rows.map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]));this.items=(s.items??[]).map(x=>({...x}));this.seq=s.seq??0}
}

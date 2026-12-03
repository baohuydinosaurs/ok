// Estimates group cohesion from pairwise affinity.
const clamp=v=>Math.max(0,Math.min(100,Number(v)||0));
export class NPCGroupBehaviorSystem {
 constructor(deps={}){this.rows=new Map();this.items=[];this.seq=0;this.clock=deps.clock??null;this.events=deps.events??null;Object.assign(this,deps)}
  evaluate(memberIds,relationships){const ids=memberIds.slice(0,30);let total=0,count=0;for(let i=0;i<ids.length;i++)for(let j=i+1;j<ids.length;j++){total+=relationships?.get?.(ids[i],ids[j])?.affinity??50;count++}return {size:ids.length,cohesion:count?Math.round(total/count):0}}
 shouldActTogether(group){return group.cohesion>=60&&group.size>=2}
 get(id){const v=this.rows.get(id);return Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v??null}
 snapshot(){return {rows:[...this.rows].map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]),items:this.items.map(x=>({...x})),seq:this.seq}}
 restore(s={}){const rows=Array.isArray(s)?s:(s.rows??[]);this.rows=new Map(rows.map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]));this.items=(s.items??[]).map(x=>({...x}));this.seq=s.seq??0}
}

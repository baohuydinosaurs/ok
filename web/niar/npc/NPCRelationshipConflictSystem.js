// Tracks unresolved interpersonal disagreements.
const clamp=v=>Math.max(0,Math.min(100,Number(v)||0));
export class NPCRelationshipConflictSystem {
 constructor(deps={}){this.rows=new Map();this.items=[];this.seq=0;this.clock=deps.clock??null;this.events=deps.events??null;Object.assign(this,deps)}
 key(a,b,extra=''){return [String(a),String(b)].sort().join('|')+'|'+extra}
 open(a,b,issue){const k=this.key(a,b),v={a,b,issue:String(issue).slice(0,160),resolved:false,openedAt:Date.now()};this.rows.set(k,v);return {...v}}
 resolve(a,b){const v=this.rows.get(this.key(a,b));if(!v)return false;v.resolved=true;return {...v}}
 get(id){const v=this.rows.get(id);return Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v??null}
 snapshot(){return {rows:[...this.rows].map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]),items:this.items.map(x=>({...x})),seq:this.seq}}
 restore(s={}){const rows=Array.isArray(s)?s:(s.rows??[]);this.rows=new Map(rows.map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]));this.items=(s.items??[]).map(x=>({...x}));this.seq=s.seq??0}
}

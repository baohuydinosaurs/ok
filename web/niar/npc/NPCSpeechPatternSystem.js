// Tracks speech habits and preferred phrase length.
const clamp=v=>Math.max(0,Math.min(100,Number(v)||0));
export class NPCSpeechPatternSystem {
 constructor(deps={}){this.rows=new Map();this.items=[];this.seq=0;this.clock=deps.clock??null;this.events=deps.events??null;Object.assign(this,deps)}
  setPattern(npcId,p={}){const v={verbosity:clamp(p.verbosity??50),directness:clamp(p.directness??50),usesSlang:!!p.usesSlang,preferredLanguage:String(p.preferredLanguage??'vi')};this.rows.set(npcId,v);return {...v}}
 getPattern(npcId){return this.get(npcId)}
 get(id){const v=this.rows.get(id);return Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v??null}
 snapshot(){return {rows:[...this.rows].map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]),items:this.items.map(x=>({...x})),seq:this.seq}}
 restore(s={}){const rows=Array.isArray(s)?s:(s.rows??[]);this.rows=new Map(rows.map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]));this.items=(s.items??[]).map(x=>({...x}));this.seq=s.seq??0}
}

// Checks simple etiquette rules before a social action.
const clamp=v=>Math.max(0,Math.min(100,Number(v)||0));
export class NPCSocialEtiquetteSystem {
 constructor(deps={}){this.rows=new Map();this.items=[];this.seq=0;this.clock=deps.clock??null;this.events=deps.events??null;Object.assign(this,deps)}
  check(action,context={}){const violations=[];if(action==='interrupt'&&context.isSpeaking)violations.push('interrupting');if(action==='enter_private_space'&&!context.invited)violations.push('no_invitation');if(action==='share_secret'&&!context.permitted)violations.push('privacy');return {allowed:violations.length===0,violations}}
 allows(action,context={}){return this.check(action,context).allowed}
 get(id){const v=this.rows.get(id);return Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v??null}
 snapshot(){return {rows:[...this.rows].map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]),items:this.items.map(x=>({...x})),seq:this.seq}}
 restore(s={}){const rows=Array.isArray(s)?s:(s.rows??[]);this.rows=new Map(rows.map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]));this.items=(s.items??[]).map(x=>({...x}));this.seq=s.seq??0}
}

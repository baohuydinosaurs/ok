// Voice profiles for tone, pace, pitch and vocabulary.
const clamp=v=>Math.max(0,Math.min(100,Number(v)||0));
export class NPCVoiceProfileSystem {
 constructor(deps={}){this.rows=new Map();this.items=[];this.seq=0;this.clock=deps.clock??null;this.events=deps.events??null;Object.assign(this,deps)}
  setProfile(npcId,profile={}){const p={tone:String(profile.tone??'neutral'),pace:clamp(profile.pace??50),pitch:clamp(profile.pitch??50),formality:clamp(profile.formality??50),vocabulary:String(profile.vocabulary??'everyday')};this.rows.set(npcId,p);return {...p}}
 getProfile(npcId){return this.get(npcId)}
 get(id){const v=this.rows.get(id);return Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v??null}
 snapshot(){return {rows:[...this.rows].map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]),items:this.items.map(x=>({...x})),seq:this.seq}}
 restore(s={}){const rows=Array.isArray(s)?s:(s.rows??[]);this.rows=new Map(rows.map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]));this.items=(s.items??[]).map(x=>({...x}));this.seq=s.seq??0}
}

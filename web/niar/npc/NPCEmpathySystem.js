// Suggests empathic responses from kindness and relationship closeness.
const clamp=v=>Math.max(0,Math.min(100,Number(v)||0));
export class NPCEmpathySystem {
 constructor(deps={}){this.rows=new Map();this.items=[];this.seq=0;this.clock=deps.clock??null;this.events=deps.events??null;Object.assign(this,deps)}
  respond(observerId,targetEmotion='sad',closeness=50){const kindness=this.personality?.get(observerId)?.kindness??50;const strength=clamp(kindness*.6+closeness*.4);return {observerId,targetEmotion,strength,suggestedAction:targetEmotion==='sad'?'comfort':targetEmotion==='angry'?'give_space':'listen'}}
 score(id){return this.personality?.get(id)?.kindness??50}
 get(id){const v=this.rows.get(id);return Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v??null}
 snapshot(){return {rows:[...this.rows].map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]),items:this.items.map(x=>({...x})),seq:this.seq}}
 restore(s={}){const rows=Array.isArray(s)?s:(s.rows??[]);this.rows=new Map(rows.map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]));this.items=(s.items??[]).map(x=>({...x}));this.seq=s.seq??0}
}

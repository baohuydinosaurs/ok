// Scores influence attempts using trust and proposal clarity.
const clamp=v=>Math.max(0,Math.min(100,Number(v)||0));
export class NPCPersuasionSystem {
 constructor(deps={}){this.rows=new Map();this.items=[];this.seq=0;this.clock=deps.clock??null;this.events=deps.events??null;Object.assign(this,deps)}
  evaluate(speakerId,listenerId,proposal={}){const trust=this.trust?.getTrust(speakerId,listenerId)??50;const curiosity=this.personality?.get(listenerId)?.curiosity??50;const clarity=clamp(proposal.clarity??50);const resistance=clamp(proposal.resistance??50);const score=clamp(trust*.35+curiosity*.25+clarity*.4-resistance*.25);return {score,accepted:score>=55}}
 attempt(a,b,p){return this.evaluate(a,b,p)}
 get(id){const v=this.rows.get(id);return Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v??null}
 snapshot(){return {rows:[...this.rows].map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]),items:this.items.map(x=>({...x})),seq:this.seq}}
 restore(s={}){const rows=Array.isArray(s)?s:(s.rows??[]);this.rows=new Map(rows.map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]));this.items=(s.items??[]).map(x=>({...x}));this.seq=s.seq??0}
}

// Controls speaker turn order and prevents repeated consecutive turns.
const clamp=v=>Math.max(0,Math.min(100,Number(v)||0));
export class NPCConversationTurnSystem {
 constructor(deps={}){this.rows=new Map();this.items=[];this.seq=0;this.clock=deps.clock??null;this.events=deps.events??null;Object.assign(this,deps)}
  next(conversationId,participants=[]){const state=this.rows.get(conversationId)??{index:-1,last:null};if(!participants.length)return null;state.index=(state.index+1)%participants.length;state.last=participants[state.index];this.rows.set(conversationId,state);return state.last}
 current(id){return this.get(id)?.last??null}
 get(id){const v=this.rows.get(id);return Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v??null}
 snapshot(){return {rows:[...this.rows].map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]),items:this.items.map(x=>({...x})),seq:this.seq}}
 restore(s={}){const rows=Array.isArray(s)?s:(s.rows??[]);this.rows=new Map(rows.map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]));this.items=(s.items??[]).map(x=>({...x}));this.seq=s.seq??0}
}

// Original Batch 19 coordinator for social interactions.
const clamp=v=>Math.max(0,Math.min(100,Number(v)||0));
export class NPCSocialInteractionDirector {
 constructor(deps={}){this.rows=new Map();this.items=[];this.seq=0;this.clock=deps.clock??null;this.events=deps.events??null;Object.assign(this,deps)}
  constructor(deps={}){Object.assign(this,deps);this.lastTick=0} interact(a,b,context={}){const etiquette=this.etiquette?.check(context.action??'talk',context)??{allowed:true};if(!etiquette.allowed)return {ok:false,reason:etiquette.violations};const trust=this.trust?.getTrust(a,b)??50;const rule=this.rules?.evaluate(context.ruleName??'default',{trust,invited:!!context.invited,anger:this.emotions?.get(a)?.anger??0});if(rule&&!rule.allowed)return {ok:false,reason:rule.reason};const mood=this.emotions?.get(a)??{};const action=mood.stress>80?'pause':trust<20?'cautious':'engage';const result={ok:true,a,b,action,trust,topic:context.topic??'greeting'};this.history?.record(a,{type:'social',otherId:b,outcome:action,minute:context.minute});this.events?.emit('npc:social-interaction',result);return result}
 tick(seconds=0){this.lastTick+=Math.max(0,Number(seconds)||0);return this.lastTick}
 get(id){const v=this.rows.get(id);return Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v??null}
 snapshot(){return {rows:[...this.rows].map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]),items:this.items.map(x=>({...x})),seq:this.seq}}
 restore(s={}){const rows=Array.isArray(s)?s:(s.rows??[]);this.rows=new Map(rows.map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]));this.items=(s.items??[]).map(x=>({...x}));this.seq=s.seq??0}
}

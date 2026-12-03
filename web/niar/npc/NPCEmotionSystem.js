const clamp=v=>Math.max(0,Math.min(100,Number(v)||0));
export class NPCEmotionSystem {
 constructor(events){this.events=events;this.states=new Map()}
 ensure(id){if(!this.states.has(id))this.states.set(id,{happiness:55,stress:15,anger:0,sadness:0,confidence:50,updated:0});return this.get(id)}
 get(id){const s=this.states.get(id);return s?{...s}:null}
 change(id,delta={}){const s=this.ensure(id);for(const k of ["happiness","stress","anger","sadness","confidence"])if(delta[k]!==undefined)s[k]=clamp(s[k]+Number(delta[k]));this.events?.emit("npc:emotion",{npcId:id,state:{...s}});return {...s}}
 tick(minutes){const d=Math.max(0,Math.min(120,minutes));for(const [id,s] of this.states){s.stress=clamp(s.stress-d*.025);s.anger=clamp(s.anger-d*.012);s.sadness=clamp(s.sadness-d*.008);s.happiness=clamp(s.happiness+d*.002)}}
 snapshot(){return [...this.states.entries()].map(([id,s])=>[id,{...s}])}
 restore(rows=[]){this.states=new Map(rows.map(([id,s])=>[id,{...s}]))}
}
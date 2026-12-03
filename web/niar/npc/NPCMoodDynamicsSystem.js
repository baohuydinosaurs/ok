const clamp=v=>Math.max(0,Math.min(100,Number(v)||0));
export class NPCMoodDynamicsSystem {
 constructor(emotions,events=null){this.emotions=emotions;this.events=events;this.baselines=new Map();this.lastMood=new Map()}
 ensure(npcId){if(!this.baselines.has(npcId)){const e=this.emotions?.ensure(npcId)??{};this.baselines.set(npcId,{happiness:e.happiness??55,stress:e.stress??15,anger:e.anger??0,sadness:e.sadness??0})}return {...this.baselines.get(npcId)}}
 applyEvent(npcId,event={}){
  this.ensure(npcId);const scale=clamp(event.intensity??25)/25;const delta={happiness:(event.happiness??0)*scale,stress:(event.stress??0)*scale,anger:(event.anger??0)*scale,sadness:(event.sadness??0)*scale,confidence:(event.confidence??0)*scale};
  const state=this.emotions?.change(npcId,delta);this.lastMood.set(npcId,{event:String(event.type??"unspecified"),minute:Number(event.minute)||0});this.events?.emit("npc:mood-event",{npcId,event:{...event},state});return state;
 }
 tick(minutes=1){const d=Math.max(0,Math.min(1440,Number(minutes)||0));for(const [id,base] of this.baselines){const e=this.emotions?.get(id);if(!e)continue;const rate=Math.min(1,d/240);this.emotions.change(id,{happiness:(base.happiness-e.happiness)*rate,stress:(base.stress-e.stress)*rate,anger:(base.anger-e.anger)*rate,sadness:(base.sadness-e.sadness)*rate})}}
 snapshot(){return {baselines:[...this.baselines].map(([id,v])=>[id,{...v}]),lastMood:[...this.lastMood].map(([id,v])=>[id,{...v}])}}
 restore(s={}){this.baselines=new Map((s.baselines??[]).map(([id,v])=>[id,{...v}]));this.lastMood=new Map((s.lastMood??[]).map(([id,v])=>[id,{...v}]))}
}
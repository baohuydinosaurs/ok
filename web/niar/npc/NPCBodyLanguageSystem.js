const clamp=v=>Math.max(0,Math.min(100,Number(v)||0));
export class NPCBodyLanguageSystem {
 constructor(emotions,personality=null,events=null){this.emotions=emotions;this.personality=personality;this.events=events;this.states=new Map()}
 evaluate(npcId,context={}){
  const e=this.emotions?.get(npcId)??{};const p=this.personality?.get(npcId)??{};
  const stress=clamp(e.stress),confidence=clamp(e.confidence??50),sociability=clamp(p.sociability??50);
  const state={posture:stress>70?"closed":confidence>70?"upright":"relaxed",gaze:sociability>70?"frequent":sociability<30?"averted":"intermittent",movement:stress>75?"restless":confidence<25?"hesitant":"calm",personalSpace:context.isStranger?"wide":sociability>65?"close":"moderate",updatedAt:Number(context.minute)||0};
  this.states.set(npcId,state);this.events?.emit("npc:body-language",{npcId,state:{...state}});return {...state};
 }
 get(npcId){const s=this.states.get(npcId);return s?{...s}:null}
 snapshot(){return [...this.states].map(([id,s])=>[id,{...s}])}
 restore(rows=[]){this.states=new Map(rows.map(([id,s])=>[id,{...s}]))}
}
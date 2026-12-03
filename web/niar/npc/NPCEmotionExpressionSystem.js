const clamp=v=>Math.max(0,Math.min(100,Number(v)||0));
export class NPCEmotionExpressionSystem {
 constructor(emotions,events=null){this.emotions=emotions;this.events=events;this.expressions=new Map()}
 evaluate(npcId){
  const e=this.emotions?.get(npcId);if(!e)return null;
  const candidates=[["angry",e.anger],["sad",e.sadness],["stressed",e.stress],["happy",e.happiness],["confident",e.confidence]];
  candidates.sort((a,b)=>b[1]-a[1]);const [label,intensity]=candidates[0];
  const state={label,intensity:clamp(intensity),face:label==="angry"?"brow_furrow":label==="sad"?"eyes_down":label==="stressed"?"tense":label==="happy"?"smile":label==="confident"?"steady_gaze":"neutral",updatedAt:Date.now()};
  this.expressions.set(npcId,state);this.events?.emit("npc:expression",{npcId,state:{...state}});return {...state};
 }
 get(npcId){const s=this.expressions.get(npcId);return s?{...s}:null}
 snapshot(){return [...this.expressions].map(([id,s])=>[id,{...s}])}
 restore(rows=[]){this.expressions=new Map(rows.map(([id,s])=>[id,{...s}]))}
}
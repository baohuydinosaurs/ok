const clamp=v=>Math.max(0,Math.min(100,Number(v)||0));
export class NPCEmotionalRegulationSystem {
 constructor(emotions,events=null){this.emotions=emotions;this.events=events;this.strategies=new Map()}
 regulate(npcId,strategy="calm_down",strength=10){const n=clamp(strength);const delta=strategy==="calm_down"?{stress:-n,anger:-n*.45}:strategy==="encourage"?{confidence:n,happiness:n*.25}:strategy==="comfort"?{sadness:-n,happiness:n*.35}:null;if(!delta)return false;const state=this.emotions.change(npcId,delta);this.strategies.set(npcId,{strategy,strength:n});this.events?.emit("npc:emotion-regulated",{npcId,strategy,state});return state}
 getLastStrategy(npcId){const s=this.strategies.get(npcId);return s?{...s}:null}
 snapshot(){return [...this.strategies].map(([id,v])=>[id,{...v}])}
 restore(rows=[]){this.strategies=new Map(rows.map(([id,v])=>[id,{...v}]))}
}
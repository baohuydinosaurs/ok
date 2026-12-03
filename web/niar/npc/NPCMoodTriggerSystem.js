export class NPCMoodTriggerSystem {
 constructor(moods,events=null){this.moods=moods;this.events=events;this.rules=new Map()}
 register(type,effect={}){this.rules.set(String(type),{...effect});return this}
 trigger(npcId,type,context={}){const effect=this.rules.get(String(type));if(!effect)return false;const result=this.moods.applyEvent(npcId,{...effect,type,minute:context.minute,intensity:context.intensity??effect.intensity});this.events?.emit("npc:mood-triggered",{npcId,type,result});return result}
 snapshot(){return [...this.rules].map(([k,v])=>[k,{...v}])}
 restore(rows=[]){this.rules=new Map(rows.map(([k,v])=>[k,{...v}]))}
}
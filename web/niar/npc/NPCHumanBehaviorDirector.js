const clamp=v=>Math.max(0,Math.min(100,Number(v)||0));
export class NPCHumanBehaviorDirector {
 constructor(deps={}){Object.assign(this,deps);this.lastTick=0}
 decide(npcId,context={}){const mood=this.emotions?.get(npcId)??{};const action=mood.stress>80?'withdraw':mood.happiness>70?'socialize':'observe';return {npcId,action,priority:clamp((mood.stress??0)*.5+(mood.happiness??50)*.3),context:String(context.reason??'routine')}}
 tick(npcIds=[],context={}){this.lastTick+=1;return npcIds.slice(0,1000).map(id=>this.decide(id,context))}
 snapshot(){return {lastTick:this.lastTick}}
 restore(v={}){this.lastTick=Number(v.lastTick)||0}
}
export class BehaviorDirector {
  constructor({registry,perception,planner,interactions,conversations,events,clock,relationships,needs,memories,brain}){Object.assign(this,{registry,perception,planner,interactions,conversations,events,clock,relationships,needs,memories,brain});this.accumulator=0;this.intervalSeconds=8;this.sequence=0}
  tick(seconds){if(this.clock.paused||this.clock.speed<=0)return;this.accumulator+=Math.max(0,Math.min(1,seconds));if(this.accumulator<this.intervalSeconds)return;this.accumulator=0;const npcs=this.registry.all().filter(n=>n.kind==="npc"&&n.status!=="deceased"&&n.active!==false);if(npcs.length<2)return;const npc=npcs[this.sequence++%npcs.length];const ranked=this.planner.decide(npc,{minuteOfDay:this.clock.minuteOfDay});if(ranked.action!=="continue"){this.events.emit("npc:decision",{id:npc.id,...ranked});if(ranked.action!=="socialize"){if(this.brain)this.brain.execute(npc,ranked.action,this.needs);return}}
    const nearby=this.perception.nearby(npc.id,10);if(!nearby.length)return;const target=nearby[0].npc;
    const result=this.interactions.resolve(npc,target,"friendly_chat");if(!result)return;
    this.relationships.change(npc.id,target.id,{affinity:result.affinity,trust:result.trust});
    this.needs.recover(npc.id,"social",result.socialA);this.needs.recover(target.id,"social",result.socialB);
    this.memories.remember(npc.id,{tag:"social_interaction",summary:result.text+" Người tham gia: "+target.name,otherPersonId:target.id,minute:(this.clock.day-1)*1440+this.clock.minuteOfDay});
    this.memories.remember(target.id,{tag:"social_interaction",summary:result.text+" Người tham gia: "+npc.name,otherPersonId:npc.id,minute:(this.clock.day-1)*1440+this.clock.minuteOfDay});
    this.events.emit("npc:social-interaction",result);
  }
}
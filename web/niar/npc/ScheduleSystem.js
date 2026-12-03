export class ScheduleSystem {
  constructor(registry,events){this.registry=registry;this.events=events}
  evaluate(minute,npc){const h=minute/60;if(h<6||h>=23)return "sleeping";if(h<8)return "preparing";if(h<12||h>=13&&h<17)return npc.job?"working":"personal";if(h<13)return "eating";if(h<19)return "commuting";if(h<21)return "socializing";return "relaxing"}
  update(minute){for(const npc of this.registry.all()){if(npc.kind!=="npc")continue;const activity=this.evaluate(minute,npc);if(activity!==npc.activity){const previous=npc.activity;npc.activity=activity;this.events.emit("npc:activity",{id:npc.id,previous,activity})}}}
}
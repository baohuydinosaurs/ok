export class AnimationController {
 constructor(events){this.events=events;this.states=new Map()}
 play(id,name="idle",duration=0){const state={name,elapsed:0,duration:Math.max(0,Number(duration)||0)};this.states.set(id,state);this.events?.emit("animation:changed",{entityId:id,...state});return {...state}}
 tick(seconds){for(const [id,s] of this.states){s.elapsed+=Math.max(0,seconds);if(s.duration&&s.elapsed>=s.duration){s.name="idle";s.duration=0;this.events?.emit("animation:changed",{entityId:id,...s})}}}
 get(id){return {...(this.states.get(id)??{name:"idle",elapsed:0,duration:0})}}
 snapshot(){return [...this.states.entries()].map(([id,s])=>[id,{...s}])}
 restore(rows=[]){this.states=new Map(rows.map(([id,s])=>[id,{...s}]))}
}
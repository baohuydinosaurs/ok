export class CrowdSimulationSystem {
 constructor({entities,spatial,navigation,movement,animation,events}){Object.assign(this,{entities,spatial,navigation,movement,animation,events});this.repathTimer=0}
 tick(seconds){const npcs=this.entities.all().filter(n=>n.kind==="npc"&&n.status!=="deceased"&&n.active!==false);this.spatial.rebuild(npcs);this.movement.tick(seconds);const after=this.entities.all().filter(n=>n.kind==="npc");this.spatial.rebuild(after);this.animation.update(after,this.navigation,seconds);this.repathTimer+=Math.max(0,seconds);if(this.repathTimer>=5){this.repathTimer=0;this.events?.emit("crowd:updated",{population:after.length,walking:after.filter(n=>this.navigation.get(n.id)?.status==="moving").length})}}
 snapshot(){return {repathTimer:this.repathTimer}}
 restore(v={}){this.repathTimer=v.repathTimer??0}
}
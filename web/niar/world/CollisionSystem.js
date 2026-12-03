export class CollisionSystem {
 constructor(grid,objects,spatial){Object.assign(this,{grid,objects,spatial})}
 canOccupy(x,y,npcId=null){const tile=this.grid.get(Math.floor(x),Math.floor(y));if(!tile||!tile.walkable||this.objects.at(Math.floor(x),Math.floor(y)).some(o=>o.blocking))return false;return !this.spatial.nearby(x,y,.42).some(v=>v.id!==npcId)}
 resolve(from,to,npcId=null){if(this.canOccupy(to.x,to.y,npcId))return {x:to.x,y:to.y,blocked:false};if(this.canOccupy(to.x,from.y,npcId))return {x:to.x,y:from.y,blocked:true};if(this.canOccupy(from.x,to.y,npcId))return {x:from.x,y:to.y,blocked:true};return {...from,blocked:true}}
}
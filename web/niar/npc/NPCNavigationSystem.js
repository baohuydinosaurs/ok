export class NPCNavigationSystem {
 constructor(pathfinding,events){this.pathfinding=pathfinding;this.events=events;this.routes=new Map()}
 setDestination(id,start,goal){const path=this.pathfinding.find({x:Math.round(start.x),y:Math.round(start.y)},goal);if(!path.length)return false;const route={npcId:id,start:{...start},goal:{...goal},path,index:path.length>1?1:0,status:path.length>1?"moving":"arrived"};this.routes.set(id,route);this.events?.emit("npc:route-set",{npcId:id,goal:{...goal},steps:path.length});return this.get(id)}
 next(id){const r=this.routes.get(id);return r&&r.path[r.index]?{...r.path[r.index]}:null}
 advance(id){const r=this.routes.get(id);if(!r)return false;r.index++;if(r.index>=r.path.length){r.status="arrived";this.events?.emit("npc:arrived",{npcId:id,goal:{...r.goal}})}return this.get(id)}
 get(id){const r=this.routes.get(id);return r?{...r,path:r.path.map(p=>({...p})),goal:{...r.goal},start:{...r.start}}:null}
 clear(id){return this.routes.delete(id)}
 snapshot(){return [...this.routes.values()].map(r=>({...r,path:r.path.map(p=>({...p}))}))}
 restore(rows=[]){this.routes.clear();for(const r of rows)this.routes.set(r.npcId,{...r,path:r.path.map(p=>({...p}))})}
}
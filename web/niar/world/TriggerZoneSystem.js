export class TriggerZoneSystem {
 constructor(events){this.events=events;this.zones=new Map();this.inside=new Map()}
 register(v){if(!v?.id||this.zones.has(v.id))return false;const z={id:v.id,type:v.type??"generic",x:Number(v.x)||0,y:Number(v.y)||0,radius:Math.max(.1,Number(v.radius)||1),buildingId:v.buildingId??null,roomId:v.roomId??null};this.zones.set(z.id,z);return {...z}}
 update(entities){for(const n of entities.filter(v=>v.kind==="npc")){const p=n.position??{x:0,y:0};for(const z of this.zones.values()){const hit=Math.hypot(p.x-z.x,p.y-z.y)<=z.radius,key=n.id+":"+z.id,was=this.inside.has(key);if(hit&&!was){this.inside.set(key,true);this.events?.emit("trigger:enter",{npcId:n.id,...z})}else if(!hit&&was){this.inside.delete(key);this.events?.emit("trigger:exit",{npcId:n.id,...z})}}}}
 snapshot(){return {zones:[...this.zones.values()].map(z=>({...z})),inside:[...this.inside.keys()]}}
 restore(v={}){this.zones.clear();this.inside=new Map();for(const z of v.zones??[])this.register(z);for(const k of v.inside??[])this.inside.set(k,true)}
}
export class BuildingEntranceSystem {
 constructor(buildings,events){this.buildings=buildings;this.events=events;this.entries=new Map()}
 register(v){if(!v?.id||this.entries.has(v.id)||!this.buildings.get(v.buildingId))return false;const e={id:v.id,buildingId:v.buildingId,doorId:v.doorId??null,roomId:v.roomId??null,x:Number(v.x)||0,y:Number(v.y)||0,radius:Math.max(.4,Number(v.radius)||1)};this.entries.set(e.id,e);return {...e}}
 nearest(x,y){return [...this.entries.values()].map(e=>({...e,distance:Math.hypot(e.x-x,e.y-y)})).sort((a,b)=>a.distance-b.distance)[0]??null}
 get(id){const e=this.entries.get(id);return e?{...e}:null}
 all(){return [...this.entries.values()].map(e=>({...e}))}
 snapshot(){return [...this.entries.values()].map(e=>({...e}))}
 restore(rows=[]){this.entries.clear();for(const e of rows)this.register(e)}
}
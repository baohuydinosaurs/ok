export class BuildingMaintenanceSystem {
 constructor(events,registry){this.events=events;this.registry=registry;this.jobs=new Map()}
 schedule(v){const b=this.registry.get(v?.buildingId);if(!b||!v.id||this.jobs.has(v.id)||!(Number(v.cost)>=0))return false;const j={id:v.id,buildingId:v.buildingId,cost:Number(v.cost),status:"scheduled",kind:v.kind??"inspection"};this.jobs.set(j.id,j);return {...j}}
 complete(id){const j=this.jobs.get(id),b=j&&this.registry.get(j.buildingId);if(!j||!b||j.status!=="scheduled")return false;this.registry.update(b.id,{condition:Math.min(100,b.condition+Math.max(5,100-b.condition)),status:"operational"});j.status="completed";this.events?.emit("building:maintained",{...j});return {...j}}
 all(){return [...this.jobs.values()].map(v=>({...v}))}
 snapshot(){return this.all()}
 restore(rows=[]){this.jobs.clear();for(const v of rows)this.jobs.set(v.id,{...v})}
}
export class CityPlanningDirector {
 constructor({clock,buildings,construction,zoning,events}){Object.assign(this,{clock,buildings,construction,zoning,events});this.lastDay=clock.day}
 plan(v){const zone=this.zoning.get(v?.zoneId);if(!zone||!this.zoning.permits(v.zoneId,v.type??"residential",v.levels??1,v.footprint??1))return null;const building=this.buildings.register(v);if(!building)return null;this.events?.emit("city:building-planned",{building});return building}
 tick(){if(this.lastDay===this.clock.day)return;this.lastDay=this.clock.day;this.events?.emit("city:planning-daily",{day:this.lastDay,buildings:this.buildings.all().length,projects:this.construction.all().filter(p=>p.status==="under-construction").length})}
 snapshot(){return {lastDay:this.lastDay}}
 restore(d={}){this.lastDay=d.lastDay??this.clock.day}
}
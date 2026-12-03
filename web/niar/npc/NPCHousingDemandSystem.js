export class NPCHousingDemandSystem {
 constructor(entities,housing){this.entities=entities;this.housing=housing;this.lastReport={}}
 calculate(){const people=this.entities.all().filter(n=>n.kind==="npc"&&n.status!=="deceased"),homes=this.housing.all(),capacity=homes.reduce((s,h)=>s+h.capacity,0),occupied=homes.reduce((s,h)=>s+h.residents.filter(id=>this.entities.get(id)?.status!=="deceased").length,0),unhoused=people.filter(n=>!this.housing.homeOf(n.id)).length;this.lastReport={population:people.length,homes:homes.length,capacity,occupied,unhoused,shortage:Math.max(0,people.length-capacity),occupancy:capacity?occupied/capacity:0};return {...this.lastReport}}
 snapshot(){return {...this.lastReport}}
 restore(v={}){this.lastReport={...v}}
}
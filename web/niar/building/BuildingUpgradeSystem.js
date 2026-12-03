export class BuildingUpgradeSystem {
 constructor(events,registry){this.events=events;this.registry=registry;this.history=[]}
 upgrade(id,levels=1){const b=this.registry.get(id),n=Math.max(1,Math.trunc(levels));if(!b||b.status!=="operational"||b.levels+n>100)return false;this.registry.update(id,{levels:b.levels+n,capacity:b.capacity+n*2});const e={buildingId:id,from:b.levels,to:b.levels+n};this.history.push(e);this.events?.emit("building:upgraded",e);return e}
 snapshot(){return this.history.map(v=>({...v}))}
 restore(rows=[]){this.history=rows.map(v=>({...v}))}
}
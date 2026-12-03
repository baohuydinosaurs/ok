export class BuildingMapLinkSystem {
 constructor(buildings,objects,points,events){Object.assign(this,{buildings,objects,points,events});this.links=new Map()}
 link(buildingId,objectId,interactionPointId=null){const b=this.buildings.get(buildingId),o=this.objects.get?this.objects.get(objectId):this.objects.all().find(v=>v.id===objectId);if(!b||!o)return false;const v={buildingId,objectId,interactionPointId};this.links.set(buildingId,v);this.events?.emit("building:map-linked",v);return {...v}}
 mapObject(buildingId){const l=this.links.get(buildingId);return l?this.objects.all().find(o=>o.id===l.objectId)??null:null}
 snapshot(){return [...this.links.values()].map(v=>({...v}))}
 restore(rows=[]){this.links.clear();for(const v of rows)this.links.set(v.buildingId,{...v})}
}
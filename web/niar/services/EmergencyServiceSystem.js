export class EmergencyServiceSystem {
 constructor(events){this.events=events;this.stations=new Map();this.units=new Map();this.incidents=new Map();}
 addStation({id,name,type,location}){if(!id||this.stations.has(id))return false;this.stations.set(id,{id,name,type,location});return true;}
 addUnit({id,stationId,type}){if(!id||this.units.has(id)||!this.stations.has(stationId))return false;this.units.set(id,{id,stationId,type,status:"available",incidentId:null});return true;}
 report({id,type,location,severity=2,description=""}){if(!id||this.incidents.has(id))return null;const incident={id,type,location,severity,description,status:"reported",unitId:null};this.incidents.set(id,incident);this.events?.emit("emergency:reported",incident);return {...incident};}
 dispatch(incidentId){const i=this.incidents.get(incidentId);if(!i||i.status!=="reported")return null;const unit=[...this.units.values()].find(u=>u.status==="available"&&(u.type===i.type||u.type==="general"));if(!unit)return null;unit.status="responding";unit.incidentId=i.id;i.unitId=unit.id;i.status="dispatched";this.events?.emit("emergency:dispatched",{incident:{...i},unit:{...unit}});return {...unit};}
 resolve(incidentId){const i=this.incidents.get(incidentId);if(!i||!i.unitId)return false;const u=this.units.get(i.unitId);if(u){u.status="available";u.incidentId=null;}i.status="resolved";this.events?.emit("emergency:resolved",i);return true;}
 all(){return [...this.incidents.values()];}
 snapshot(){return {stations:[...this.stations.values()],units:[...this.units.values()],incidents:this.all().map(i=>({...i}))};}
 restore(d={}){this.stations=new Map((d.stations??[]).map(x=>[x.id,{...x}]));this.units=new Map((d.units??[]).map(x=>[x.id,{...x}]));this.incidents=new Map((d.incidents??[]).map(x=>[x.id,{...x}]));}
}
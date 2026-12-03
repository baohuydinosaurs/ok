export class FireSafetySystem {
 constructor(events){this.events=events;this.inspections=new Map();this.hazards=new Map();}
 inspect({id,facilityId,risk="low",notes=""}){if(!id||this.inspections.has(id))return false;this.inspections.set(id,{id,facilityId,risk,notes,passed:risk==="low",status:"complete"});this.events?.emit("fire:inspection",this.inspections.get(id));return true;}
 reportHazard({id,location,kind="fire-risk",severity=2}){if(!id||this.hazards.has(id))return false;this.hazards.set(id,{id,location,kind,severity,status:"open"});this.events?.emit("fire:hazard",this.hazards.get(id));return true;}
 closeHazard(id){const h=this.hazards.get(id);if(!h)return false;h.status="closed";return true;}
 all(){return {inspections:[...this.inspections.values()],hazards:[...this.hazards.values()]};}
 snapshot(){const a=this.all();return {inspections:a.inspections.map(x=>({...x})),hazards:a.hazards.map(x=>({...x}))};}
 restore(d={}){this.inspections=new Map((d.inspections??[]).map(x=>[x.id,{...x}]));this.hazards=new Map((d.hazards??[]).map(x=>[x.id,{...x}]));}
}
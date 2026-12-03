export class BuildingConstructionSystem {
 constructor(events,registry){this.events=events;this.registry=registry;this.projects=new Map()}
 start(v){if(!v?.id||this.projects.has(v.id)||!this.registry.get(v.buildingId)||!(Number(v.cost)>=0))return null;const p={id:v.id,buildingId:v.buildingId,cost:Number(v.cost),progress:0,requiredWork:Math.max(1,Number(v.requiredWork)||10),status:"under-construction"};this.projects.set(p.id,p);this.registry.update(p.buildingId,{status:p.status});this.events?.emit("building:construction-started",{...p});return {...p}}
 advance(id,work=1){const p=this.projects.get(id);if(!p||p.status!=="under-construction"||!(Number(work)>0))return false;p.progress=Math.min(p.requiredWork,p.progress+Number(work));if(p.progress>=p.requiredWork){p.status="completed";this.registry.update(p.buildingId,{status:"operational"});this.events?.emit("building:completed",{...p})}return {...p}}
 all(){return [...this.projects.values()].map(v=>({...v}))}
 snapshot(){return this.all()}
 restore(rows=[]){this.projects.clear();for(const v of rows)this.projects.set(v.id,{...v})}
}
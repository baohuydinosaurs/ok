export class BuildingDamageSystem {
 constructor(events,registry){this.events=events;this.registry=registry;this.reports=[]}
 apply(id,amount,reason="wear"){const b=this.registry.get(id),n=Number(amount);if(!b||!Number.isFinite(n)||n<=0)return false;const condition=Math.max(0,b.condition-n);this.registry.update(id,{condition,status:condition===0?"unsafe":b.status});const r={buildingId:id,damage:n,reason,condition};this.reports.push(r);this.events?.emit("building:damaged",r);return r}
 snapshot(){return this.reports.map(v=>({...v}))}
 restore(rows=[]){this.reports=rows.map(v=>({...v}))}
}
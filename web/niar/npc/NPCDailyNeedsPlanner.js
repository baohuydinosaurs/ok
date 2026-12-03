export class NPCDailyNeedsPlanner {
 constructor(entities,preferences){this.entities=entities;this.preferences=preferences;this.plans=new Map()}
 plan(id){const n=this.entities.get(id);if(!n||n.kind!=="npc")return null;const p=this.preferences.ensure(id);const plan=[{time:"07:00",activity:"ăn sáng",need:"hunger"},{time:"09:00",activity:"công việc hoặc học tập",need:"purpose"},{time:"12:00",activity:"ăn trưa",need:"hunger"},{time:"17:30",activity:p.activity,need:"fun"},{time:"19:00",activity:p.socialStyle==="hướng nội"?"thư giãn riêng":"gặp gỡ bạn bè",need:"social"},{time:"22:00",activity:"nghỉ ngơi",need:"energy"}];this.plans.set(id,plan);return plan.map(x=>({...x}))}
 get(id){return (this.plans.get(id)??[]).map(x=>({...x}))}
 snapshot(){return [...this.plans.entries()].map(([id,p])=>[id,p.map(x=>({...x}))])}
 restore(rows=[]){this.plans=new Map(rows.map(([id,p])=>[id,p.map(x=>({...x}))]))}
}
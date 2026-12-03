export class HealthcareSystem {
 constructor(events){this.events=events;this.clinics=new Map();this.cases=new Map();}
 addClinic({id,name,capacity=3,staff=2}){if(!id||this.clinics.has(id))return false;this.clinics.set(id,{id,name,capacity,staff,queue:[]});return true;}
 requestCare({id,personId,need="general",severity=2}){if(!id||this.cases.has(id))return null;const c=[...this.clinics.values()].sort((a,b)=>a.queue.length-b.queue.length)[0];if(!c||c.queue.length>=c.capacity)return null;const item={id,personId,need,severity:Math.max(1,Math.min(5,severity)),clinicId:c.id,status:"waiting",createdAt:Date.now()};c.queue.push(id);this.cases.set(id,item);this.events?.emit("health:case-created",item);return {...item};}
 treatNext(clinicId){const c=this.clinics.get(clinicId);if(!c||!c.staff||!c.queue.length)return null;const id=c.queue.shift(),item=this.cases.get(id);if(!item)return null;item.status="treated";this.events?.emit("health:case-treated",item);return {...item};}
 all(){return [...this.cases.values()];}
 snapshot(){return {clinics:[...this.clinics.values()].map(c=>({...c,queue:[...c.queue]})),cases:this.all().map(x=>({...x}))};}
 restore(d={}){this.clinics=new Map((d.clinics??[]).map(c=>[c.id,{...c,queue:[...c.queue]}]));this.cases=new Map((d.cases??[]).map(x=>[x.id,{...x}]));}
}
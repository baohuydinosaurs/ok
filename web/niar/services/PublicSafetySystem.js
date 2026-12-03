export class PublicSafetySystem {
 constructor(events){this.events=events;this.patrols=new Map();this.reports=new Map();}
 addPatrol({id,area,officers=2}){if(!id||this.patrols.has(id))return false;this.patrols.set(id,{id,area,officers,status:"on-duty",reports:0});return true;}
 fileReport({id,category,location,description=""}){if(!id||this.reports.has(id))return null;const r={id,category,location,description,status:"filed",createdAt:Date.now()};this.reports.set(id,r);this.events?.emit("safety:report-filed",r);return {...r};}
 reviewReport(id){const r=this.reports.get(id);if(!r||r.status!=="filed")return false;r.status="reviewed";return true;}
 all(){return [...this.reports.values()];}
 snapshot(){return {patrols:[...this.patrols.values()].map(x=>({...x})),reports:this.all().map(x=>({...x}))};}
 restore(d={}){this.patrols=new Map((d.patrols??[]).map(x=>[x.id,{...x}]));this.reports=new Map((d.reports??[]).map(x=>[x.id,{...x}]));}
}
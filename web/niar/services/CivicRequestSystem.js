export class CivicRequestSystem {
 constructor(events){this.events=events;this.requests=new Map();}
 submit({id,personId=null,category,location,description,priority=3}){if(!id||this.requests.has(id)||!category||!location)return null;const r={id,personId,category,location,description:description??"",priority:Math.max(1,Math.min(5,priority)),status:"submitted",createdAt:Date.now(),resolution:""};this.requests.set(id,r);this.events?.emit("civic:request-submitted",r);return {...r};}
 update(id,status,resolution=""){const r=this.requests.get(id);if(!r||!["accepted","in-progress","resolved","rejected"].includes(status))return false;r.status=status;r.resolution=resolution;this.events?.emit("civic:request-updated",r);return true;}
 all(){return [...this.requests.values()];}
 snapshot(){return this.all().map(r=>({...r}));}
 restore(d=[]){this.requests=new Map(d.map(r=>[r.id,{...r}]));}
}
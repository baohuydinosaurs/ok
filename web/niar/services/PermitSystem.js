export class PermitSystem {
 constructor(events){this.events=events;this.permits=new Map();}
 apply({id,applicantId,type,location,details=""}){if(!id||this.permits.has(id)||!type||!location)return null;const p={id,applicantId,type,location,details,status:"pending",decision:"",createdAt:Date.now()};this.permits.set(id,p);this.events?.emit("permit:applied",p);return {...p};}
 decide(id,approved,reason=""){const p=this.permits.get(id);if(!p||p.status!=="pending")return false;p.status=approved?"approved":"rejected";p.decision=reason;this.events?.emit("permit:decided",p);return true;}
 all(){return [...this.permits.values()];}
 snapshot(){return this.all().map(p=>({...p}));}
 restore(d=[]){this.permits=new Map(d.map(p=>[p.id,{...p}]));}
}
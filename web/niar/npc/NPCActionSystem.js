export class NPCActionSystem {
 constructor(entities,events){this.entities=entities;this.events=events;this.queue=[];this.active=new Map()}
 enqueue(v){if(!v?.npcId||!v.type||!this.entities.get(v.npcId))return false;const job={id:v.id??"action-"+Date.now()+"-"+this.queue.length,npcId:v.npcId,type:v.type,targetId:v.targetId??null,status:"queued",createdAt:v.createdAt??0};this.queue.push(job);this.events?.emit("npc:action-queued",{...job});return {...job}}
 startNext(npcId){if(this.active.has(npcId))return this.active.get(npcId);const i=this.queue.findIndex(a=>a.npcId===npcId&&a.status==="queued");if(i<0)return null;const a=this.queue.splice(i,1)[0];a.status="active";this.active.set(npcId,a);this.events?.emit("npc:action-started",{...a});return {...a}}
 complete(npcId,result={}){const a=this.active.get(npcId);if(!a)return false;a.status="completed";a.result={...result};this.active.delete(npcId);this.events?.emit("npc:action-completed",{...a});return {...a}}
 cancel(npcId){const a=this.active.get(npcId);if(!a)return false;a.status="cancelled";this.active.delete(npcId);this.events?.emit("npc:action-cancelled",{...a});return true}
 get(npcId){const a=this.active.get(npcId);return a?{...a}:null}
 snapshot(){return {queue:this.queue.map(a=>({...a})),active:[...this.active.entries()].map(([id,a])=>[id,{...a}])}}
 restore(v={}){this.queue=(v.queue??[]).map(a=>({...a}));this.active=new Map((v.active??[]).map(([id,a])=>[id,{...a}]))}
}
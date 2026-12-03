const allowed=new Set(["wave","nod","shake_head","point","handshake","shrug","clap","sit","stand"]);
export class NPCGestureSystem {
 constructor(events=null){this.events=events;this.active=new Map();this.history=new Map()}
 perform(npcId,gesture,options={}){
  if(!allowed.has(gesture))return false;
  const item={gesture,duration:Math.max(100,Math.min(10000,Number(options.duration)||1200)),targetId:options.targetId??null,startedAt:Number(options.minute)||0};
  this.active.set(npcId,item);const rows=this.history.get(npcId)??[];rows.push({...item});if(rows.length>40)rows.shift();this.history.set(npcId,rows);this.events?.emit("npc:gesture",{npcId,...item});return {...item};
 }
 current(npcId){const v=this.active.get(npcId);return v?{...v}:null}
 finish(npcId){return this.active.delete(npcId)}
 snapshot(){return {active:[...this.active].map(([id,v])=>[id,{...v}]),history:[...this.history].map(([id,v])=>[id,v.map(x=>({...x}))])}}
 restore(s={}){this.active=new Map((s.active??[]).map(([id,v])=>[id,{...v}]));this.history=new Map((s.history??[]).map(([id,v])=>[id,v.map(x=>({...x}))]))}
}
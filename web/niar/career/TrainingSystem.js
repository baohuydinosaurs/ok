export class TrainingSystem{
 #courses=new Map();
 constructor(events,skills){this.events=events;this.skills=skills}
 enroll(id,npcId,skill,days=3){if(!id||!npcId||!skill||this.#courses.has(id))return false;this.#courses.set(id,{id,npcId,skill,remaining:Math.max(1,Math.trunc(days)),status:"active"});this.events.emit("career:training-started",{id,npcId,skill});return true}
 completeDay(){for(const c of this.#courses.values())if(c.status==="active"){c.remaining--;if(c.remaining<=0){c.status="completed";this.skills.improve(c.npcId,c.skill,10);this.events.emit("career:training-completed",{...c})}}}
 all(){return [...this.#courses.values()].map(c=>({...c}))}
 snapshot(){return this.all()}
 restore(items=[]){this.#courses.clear();for(const c of items)this.#courses.set(c.id,{...c})}
}
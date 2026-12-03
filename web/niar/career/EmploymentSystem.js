export class EmploymentSystem{
 #jobs=new Map();
 constructor(events,catalog,skills){Object.assign(this,{events,catalog,skills})}
 hire(npcId,jobId,employer="NIAR Company"){const job=this.catalog.get(jobId);if(!job||!npcId||this.#jobs.has(npcId)||this.count(jobId)>=job.slots)return false;const skill=this.skills.bestFit(npcId,job);if(skill<job.minSkill)return false;const contract={npcId,jobId,title:job.title,employer,baseSalary:job.salary,shiftStart:job.shiftStart,shiftEnd:job.shiftEnd,status:"active",daysWorked:0,performance:50};this.#jobs.set(npcId,contract);this.events.emit("career:hired",{...contract});return true}
 fire(npcId,reason="contract-ended"){const c=this.#jobs.get(npcId);if(!c)return false;this.#jobs.delete(npcId);this.events.emit("career:terminated",{...c,reason});return true}
 get(npcId){const c=this.#jobs.get(npcId);return c?{...c}:null}
 update(npcId,patch){const c=this.#jobs.get(npcId);if(!c)return false;Object.assign(c,patch);return true}
 count(jobId){return [...this.#jobs.values()].filter(c=>c.jobId===jobId).length}
 all(){return [...this.#jobs.values()].map(c=>({...c}))}
 snapshot(){return this.all()}
 restore(items=[]){this.#jobs.clear();for(const c of items)this.#jobs.set(c.npcId,{...c})}
}
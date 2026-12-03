export class RecruitmentSystem{
 #applications=new Map();
 constructor(events,employment,skills,catalog){Object.assign(this,{events,employment,skills,catalog})}
 apply(id,npcId,jobId){if(!id||!npcId||this.#applications.has(id)||!this.catalog.get(jobId)||this.employment.get(npcId))return false;const job=this.catalog.get(jobId),skill=this.skills.bestFit(npcId,job);const status=skill>=job.minSkill?"qualified":"needs-training";const app={id,npcId,jobId,skill,status,createdAt:Date.now()};this.#applications.set(id,app);this.events.emit("career:application",{...app});return true}
 decide(id,accept=true){const a=this.#applications.get(id);if(!a||a.status!=="qualified"||!accept)return false;if(!this.employment.hire(a.npcId,a.jobId))return false;a.status="accepted";this.events.emit("career:application-decided",{...a});return true}
 all(){return [...this.#applications.values()].map(a=>({...a}))}
 snapshot(){return this.all()}
 restore(items=[]){this.#applications.clear();for(const a of items)this.#applications.set(a.id,{...a})}
}
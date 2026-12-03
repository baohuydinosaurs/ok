export class SkillSystem{
 #skills=new Map();
 ensure(id){if(!this.#skills.has(id))this.#skills.set(id,{communication:20,technical:20,creativity:20,leadership:10,service:20});return this.get(id)}
 get(id){const s=this.#skills.get(id);return s?{...s}:null}
 improve(id,skill,amount=1){const s=this.#skills.get(id);if(!s||!(skill in s)||!Number.isFinite(amount)||amount<=0)return false;s[skill]=Math.min(100,s[skill]+amount);return true}
 bestFit(id,job){const s=this.ensure(id);const key={office:"communication",operations:"leadership",design:"creativity",developer:"technical",chef:"service",barista:"service"}[job.id.split("-")[0]]??"communication";return s[key]??0}
 snapshot(){return [...this.#skills].map(([npcId,skills])=>({npcId,skills:{...skills}}))}
 restore(items=[]){this.#skills.clear();for(const x of items)this.#skills.set(x.npcId,{...x.skills})}
}
export class SkillSystem{
 #skills=new Map();
 ensure(id){if(!this.#skills.has(id))this.#skills.set(id,{communication:20,technical:20,creativity:20,leadership:10,service:20});return this.get(id)}
 get(id){const s=this.#skills.get(id);return s?{...s}:null}
 set(id,values={}){const current=this.ensure(id);for(const [key,value] of Object.entries(values))if(key in current&&Number.isFinite(value))current[key]=Math.max(0,Math.min(100,value));this.#skills.set(id,current);return this.get(id)}
 improve(id,skill,amount=1){const s=this.#skills.get(id);if(!s||!(skill in s)||!Number.isFinite(amount)||amount<=0)return false;s[skill]=Math.min(100,s[skill]+amount);return true}
 bestFit(id,job){const s=this.ensure(id);const key=job.id.startsWith("operations")?"leadership":job.id.startsWith("designer")?"creativity":job.id.startsWith("developer")?"technical":job.id.startsWith("chef")||job.id.startsWith("barista")?"service":"communication";return s[key]??0}
 snapshot(){return [...this.#skills].map(([npcId,skills])=>({npcId,skills:{...skills}}))}
 restore(items=[]){this.#skills.clear();for(const x of items)this.#skills.set(x.npcId,{...x.skills})}
}
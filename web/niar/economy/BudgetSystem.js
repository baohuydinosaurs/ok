export class BudgetSystem {
  #plans=new Map();
  set(npcId,{dailyLimit=100,food=40,housing=35,leisure=15}={}){if(!npcId)return false;const total=Math.max(0,Number(dailyLimit)||0),parts=[food,housing,leisure].map(x=>Math.max(0,Number(x)||0));const sum=parts.reduce((a,b)=>a+b,0);this.#plans.set(npcId,{dailyLimit:total,food:parts[0],housing:parts[1],leisure:parts[2],allocated:sum});return true}
  get(npcId){const p=this.#plans.get(npcId);return p?{...p}:null}
  remaining(npcId,spent=0){const p=this.#plans.get(npcId);return p?Math.max(0,p.dailyLimit-Math.max(0,spent)):0}
  snapshot(){return [...this.#plans].map(([npcId,plan])=>({npcId,...plan}))}
  restore(items=[]){this.#plans.clear();for(const p of items){const {npcId,...plan}=p;this.#plans.set(npcId,plan)}}
}
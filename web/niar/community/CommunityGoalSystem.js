export class CommunityGoalSystem {
  #goals=new Map();
  constructor(events){this.events=events}
  create({id,title,target=100,description=""}){if(!id||this.#goals.has(id))return false;this.#goals.set(id,{id,title,description,target:Math.max(1,Number(target)||1),progress:0,contributors:{},status:"active"});this.events.emit("community:goal",{...this.get(id)});return true}
  contribute(goalId,personId,amount=1){const g=this.#goals.get(goalId);if(!g||g.status!=="active"||!personId)return false;const value=Math.max(0,Number(amount)||0);if(!value)return false;g.progress=Math.min(g.target,g.progress+value);g.contributors[personId]=(g.contributors[personId]??0)+value;if(g.progress>=g.target)g.status="completed";this.events.emit("community:progress",this.get(goalId));return true}
  get(id){const g=this.#goals.get(id);return g?structuredClone(g):null}
  all(){return [...this.#goals.values()].map(g=>structuredClone(g))}
  snapshot(){return this.all()}
  restore(goals=[]){this.#goals.clear();for(const g of goals)this.#goals.set(g.id,structuredClone(g))}
}
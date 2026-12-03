export class PerformanceSystem{
 #scores=new Map();
 constructor(events){this.events=events}
 get(id){return this.#scores.get(id)??50}
 record(id,delta,reason="work"){const next=Math.max(0,Math.min(100,this.get(id)+delta));this.#scores.set(id,next);this.events.emit("career:performance",{npcId:id,score:next,reason});return next}
 snapshot(){return [...this.#scores].map(([npcId,score])=>({npcId,score}))}
 restore(items=[]){this.#scores.clear();for(const x of items)this.#scores.set(x.npcId,x.score)}
}
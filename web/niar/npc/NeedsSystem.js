const KEYS=["hunger","thirst","energy","social","hygiene"];
export class NeedsSystem {
  constructor(registry,events){this.registry=registry;this.events=events}
  tick(minutes){const dt=Math.max(0,Math.min(120,minutes));for(const npc of this.registry.all()){if(npc.kind!=="npc"||npc.status==="deceased"||npc.active===false)continue;const n=npc.needs??(npc.needs={hunger:85,thirst:90,energy:90,social:70,hygiene:90});const old={...n};n.hunger=this.#c(n.hunger-dt*.045);n.thirst=this.#c(n.thirst-dt*.075);n.energy=this.#c(n.energy+dt*(npc.activity==="sleeping"?.18:-.035));n.social=this.#c(n.social-dt*.018);n.hygiene=this.#c(n.hygiene-dt*.012);if(KEYS.some(k=>old[k]!==n[k]))this.events.emit("npc:needs",{id:npc.id,needs:{...n}})}}
  recover(id,key,amount){const npc=this.registry.get(id);if(!npc||!KEYS.includes(key))return false;npc.needs[key]=this.#c(npc.needs[key]+Math.max(0,Number(amount)||0));this.events.emit("npc:needs",{id,needs:{...npc.needs}});return true}
  #c(v){return Math.max(0,Math.min(100,Number(v)||0))}
}
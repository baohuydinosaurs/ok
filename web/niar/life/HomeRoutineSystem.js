const CHORES=["clean","cook","laundry","repair","shopping"];
export class HomeRoutineSystem {
  #chores=new Map();
  constructor(events){this.events=events}
  schedule({id,homeId,npcId,task="clean",minute=540,repeatDaily=true}){if(!id||!homeId||!npcId||!CHORES.includes(task)||this.#chores.has(id))return false;this.#chores.set(id,{id,homeId,npcId,task,minute:Math.max(0,Math.min(1439,Math.trunc(minute))),repeatDaily,lastDay:0,completed:0});return true}
  tick(day,minute){for(const c of this.#chores.values())if(c.minute<=minute&&c.lastDay!==day){c.lastDay=day;c.completed++;this.events.emit("home:chore-due",structuredClone(c));if(!c.repeatDaily)c.disabled=true}}
  all(){return [...this.#chores.values()].filter(c=>!c.disabled).map(c=>structuredClone(c))}
  snapshot(){return [...this.#chores.values()].map(c=>structuredClone(c))}
  restore(items=[]){this.#chores.clear();for(const c of items)this.#chores.set(c.id,structuredClone(c))}
}
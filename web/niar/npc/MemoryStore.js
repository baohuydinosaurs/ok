export class MemoryStore {
  #items=new Map();constructor(events,capacity=160){this.events=events;this.capacity=Math.max(20,capacity)}
  remember(personId,{tag,summary,otherPersonId=null,importance=1,minute=0}={}){if(!personId||!tag||!summary)return null;const list=this.#items.get(personId)??[];const item={id:crypto.randomUUID(),tag,summary:String(summary).slice(0,280),otherPersonId,importance:Math.max(0,Math.min(3,importance)),minute:Math.max(0,minute)};list.push(item);while(list.length>this.capacity)list.shift();this.#items.set(personId,list);this.events.emit("npc:memory",{personId,memory:{...item}});return item.id}
  recent(id,count=12){return (this.#items.get(id)??[]).slice(-Math.max(0,Math.min(50,count))).reverse().map(x=>({...x}))}
  snapshot(){return Object.fromEntries([...this.#items].map(([id,list])=>[id,list.map(x=>({...x}))]))}
  restore(data={}){this.#items.clear();for(const [id,list] of Object.entries(data))this.#items.set(id,Array.isArray(list)?list.slice(-this.capacity):[])}
}
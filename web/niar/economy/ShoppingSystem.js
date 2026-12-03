export class ShoppingSystem {
  #bags=new Map();
  add(npcId,itemId,quantity=1){if(!npcId||!itemId)return false;const bag=this.#bags.get(npcId)??{};bag[itemId]=(bag[itemId]??0)+Math.max(1,Math.trunc(quantity));this.#bags.set(npcId,bag);return true}
  count(npcId,itemId){return this.#bags.get(npcId)?.[itemId]??0}
  consume(npcId,itemId,quantity=1){const bag=this.#bags.get(npcId),q=Math.max(1,Math.trunc(quantity));if(!bag||bag[itemId]<q)return false;bag[itemId]-=q;if(!bag[itemId])delete bag[itemId];return true}
  inventory(npcId){return {...(this.#bags.get(npcId)??{})}}
  snapshot(){return [...this.#bags].map(([npcId,items])=>({npcId,items:{...items}}))}
  restore(items=[]){this.#bags.clear();for(const x of items)this.#bags.set(x.npcId,{...x.items})}
}
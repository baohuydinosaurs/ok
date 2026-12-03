export class EntityRegistry {
  #items=new Map();
  add(entity){if(!entity?.id||this.#items.has(entity.id))throw new Error("ID entity không hợp lệ hoặc bị trùng");if(entity.kind==="npc"&&entity.status!=="deceased"&&this.all().filter(x=>x.kind==="npc"&&x.status!=="deceased").length>=1000)throw new Error("Đã đạt giới hạn tối đa 1.000 NPC đang sống");this.#items.set(entity.id,structuredClone(entity));return this.get(entity.id)}
  get(id){return this.#items.get(id)??null}
  update(id,patch){const item=this.get(id);if(!item)return false;Object.assign(item,patch);return true}
  remove(id){return this.#items.delete(id)}
  all(){return [...this.#items.values()]}
  snapshot(){return this.all().map(x=>structuredClone(x))}
  restore(items=[]){this.#items.clear();for(const item of items)this.add(item)}
}
export class EventBus {
  #listeners = new Map();
  on(type, callback) { if(typeof callback!=="function") throw new TypeError("callback"); const set=this.#listeners.get(type)??new Set(); set.add(callback); this.#listeners.set(type,set); return ()=>{set.delete(callback);if(!set.size)this.#listeners.delete(type)}; }
  emit(type, payload) { for(const fn of [...(this.#listeners.get(type)??[])]) fn(payload); }
  clear() { this.#listeners.clear(); }
}
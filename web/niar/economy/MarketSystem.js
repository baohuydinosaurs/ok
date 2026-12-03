const DEFAULTS={rice:{name:"Gạo",price:18},meal:{name:"Suất ăn",price:35},water:{name:"Nước uống",price:8},soap:{name:"Xà phòng",price:12},medicine:{name:"Thuốc cơ bản",price:45}};
export class MarketSystem {
  #goods=new Map(Object.entries(DEFAULTS).map(([id,item])=>[id,{id,...item,stock:100}]));
  constructor(events){this.events=events}
  get(id){const g=this.#goods.get(id);return g?{...g}:null}
  all(){return [...this.#goods.values()].map(g=>({...g}))}
  setStock(id,stock){const g=this.#goods.get(id);if(!g)return false;g.stock=Math.max(0,Math.trunc(Number(stock)||0));this.events.emit("market:stock",{id,stock:g.stock});return true}
  purchase(id,quantity=1){const g=this.#goods.get(id),q=Math.max(1,Math.trunc(quantity));if(!g||g.stock<q)return null;g.stock-=q;return {itemId:id,name:g.name,quantity:q,total:g.price*q}}
  snapshot(){return this.all()}
  restore(items=[]){for(const g of items)if(this.#goods.has(g.id))this.#goods.set(g.id,{...g})}
}
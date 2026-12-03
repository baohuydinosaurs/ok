export class ObjectPlacementSystem {
 constructor(grid,events){this.grid=grid;this.events=events;this.items=new Map()}
 place(v){if(!v?.id||this.items.has(v.id)||!Number.isInteger(v.x)||!Number.isInteger(v.y)||!this.grid.get(v.x,v.y))return false;const t=this.grid.get(v.x,v.y);if(t.water)return false;const o={id:v.id,type:v.type??"prop",name:v.name??v.type??"Vật thể",x:v.x,y:v.y,rotation:Number(v.rotation)||0,blocking:v.blocking!==false};if(o.blocking&&[...this.items.values()].some(q=>q.x===o.x&&q.y===o.y&&q.blocking))return false;this.items.set(o.id,o);this.events?.emit("map:object-placed",{...o});return {...o}}
 remove(id){const o=this.items.get(id);if(!o)return false;this.items.delete(id);this.events?.emit("map:object-removed",{...o});return true}
 all(){return [...this.items.values()].map(v=>({...v}))}
 at(x,y){return this.all().filter(v=>v.x===x&&v.y===y)}
 snapshot(){return this.all()}
 restore(rows=[]){this.items.clear();for(const v of rows)this.place(v)}
}
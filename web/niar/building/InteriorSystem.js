export class InteriorSystem {
 constructor(){this.rooms=new Map()}
 addRoom(v){if(!v?.id||this.rooms.has(v.id)||!v.buildingId)return false;this.rooms.set(v.id,{id:v.id,buildingId:v.buildingId,name:v.name??v.id,type:v.type??"living",area:Math.max(1,Number(v.area)||12),finish:v.finish??"standard"});return this.get(v.id)}
 get(id){const v=this.rooms.get(id);return v?{...v}:null}
 all(){return [...this.rooms.values()].map(v=>({...v}))}
 snapshot(){return this.all()}
 restore(rows=[]){this.rooms.clear();for(const v of rows)this.addRoom(v)}
}
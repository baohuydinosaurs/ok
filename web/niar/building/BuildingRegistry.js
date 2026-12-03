export class BuildingRegistry {
 constructor(){this.items=new Map()}
 register(v){if(!v?.id||this.items.has(v.id))return false;this.items.set(v.id,{id:v.id,name:v.name??v.id,type:v.type??"residential",zoneId:v.zoneId??"zone-central",levels:Math.max(1,Math.trunc(v.levels??1)),condition:Math.max(0,Math.min(100,v.condition??100)),status:v.status??"planned",footprint:Math.max(1,Number(v.footprint)||1),style:v.style??"modern",capacity:Math.max(0,Math.trunc(v.capacity??0))});return this.get(v.id)}
 get(id){const v=this.items.get(id);return v?{...v}:null}
 all(){return [...this.items.keys()].map(id=>this.get(id))}
 update(id,patch={}){const v=this.items.get(id);if(!v)return false;for(const k of ["name","type","zoneId","style","capacity","footprint","levels","condition","status"])if(patch[k]!==undefined)v[k]=patch[k];return this.get(id)}
 snapshot(){return this.all()}
 restore(rows=[]){this.items.clear();for(const v of rows)this.register(v)}
}
export class ZoningSystem {
 constructor(){this.zones=new Map()}
 add(v){if(!v?.id||this.zones.has(v.id))return false;this.zones.set(v.id,{id:v.id,name:v.name??v.id,type:v.type??"mixed",area:Math.max(0,Number(v.area)||0),maxHeight:Math.max(1,Number(v.maxHeight)||20),density:Math.max(0,Math.min(1,Number(v.density)||0.5))});return this.get(v.id)}
 get(id){const v=this.zones.get(id);return v?{...v}:null}
 all(){return [...this.zones.values()].map(v=>({...v}))}
 permits(zoneId,type,height,footprint){const z=this.zones.get(zoneId);if(!z)return false;const compatible=z.type==="mixed"||z.type===type||z.type==="residential"&&type==="residential"||z.type==="commercial"&&type==="commercial";return compatible&&Number(height)<=z.maxHeight&&Number(footprint)<=z.area*z.density}
 snapshot(){return this.all()}
 restore(rows=[]){this.zones.clear();for(const v of rows)this.add(v)}
}
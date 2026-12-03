export class BiomeSystem {
 constructor(){this.zones=new Map()}
 add(v){if(!v?.id||this.zones.has(v.id))return false;this.zones.set(v.id,{id:v.id,name:v.name??v.id,biome:v.biome??"urban",area:Math.max(0,Number(v.area)||0),vegetation:Math.max(0,Math.min(100,v.vegetation??30)),biodiversity:Math.max(0,Math.min(100,v.biodiversity??30))});return this.get(v.id)}
 get(id){const z=this.zones.get(id);return z?{...z}:null}
 all(){return [...this.zones.values()].map(z=>({...z}))}
 snapshot(){return this.all()}
 restore(rows=[]){this.zones.clear();for(const z of rows)this.add(z)}
}
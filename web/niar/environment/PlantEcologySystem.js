export class PlantEcologySystem {
 constructor(events){this.events=events;this.plants=new Map()}
 add(v){if(!v?.id||this.plants.has(v.id))return false;this.plants.set(v.id,{id:v.id,name:v.name??v.id,species:v.species??"tree",health:Math.max(0,Math.min(100,v.health??80)),growth:Math.max(0,Math.min(100,v.growth??25)),waterNeed:Math.max(0,v.waterNeed??1),zone:v.zone??"park",status:"healthy"});return this.get(v.id)}
 get(id){const p=this.plants.get(id);return p?{...p}:null}
 all(){return [...this.plants.values()].map(p=>({...p}))}
 tick(weather){for(const p of this.plants.values()){const wet=weather.type==="rain"?1.4:weather.type==="heatwave"?0.45:0.85;p.health=Math.max(0,Math.min(100,p.health+(wet>=p.waterNeed?0.08:-0.22)));p.growth=Math.max(0,Math.min(100,p.growth+(p.health>35?0.035:0)));p.status=p.health<25?"stressed":p.health<55?"weak":"healthy"}}
 snapshot(){return this.all()}
 restore(rows=[]){this.plants.clear();for(const p of rows)this.add(p)}
}
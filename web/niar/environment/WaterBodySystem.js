export class WaterBodySystem {
 constructor(events){this.events=events;this.bodies=new Map()}
 add(v){if(!v?.id||this.bodies.has(v.id))return false;this.bodies.set(v.id,{id:v.id,name:v.name??v.id,type:v.type==="river"?"river":"lake",volume:Math.max(0,Number(v.volume)||0),capacity:Math.max(1,Number(v.capacity)||1),quality:Math.max(0,Math.min(100,v.quality??80)),pollution:Math.max(0,Math.min(100,v.pollution??0))});return this.get(v.id)}
 get(id){const w=this.bodies.get(id);return w?{...w}:null}
 all(){return [...this.bodies.values()].map(w=>({...w}))}
 tick(weather){for(const w of this.bodies.values()){if(weather.type==="rain")w.volume=Math.min(w.capacity,w.volume+weather.rainfall*0.01);w.quality=Math.max(0,Math.min(100,100-w.pollution))}}
 addPollution(id,amount){const w=this.bodies.get(id);if(!w||!Number.isFinite(amount))return false;w.pollution=Math.max(0,Math.min(100,w.pollution+amount));w.quality=100-w.pollution;this.events?.emit("environment:water-quality",{...w});return this.get(id)}
 snapshot(){return this.all()}
 restore(rows=[]){this.bodies.clear();for(const w of rows)this.add(w)}
}
export class AnimalSystem {
 constructor(events){this.events=events;this.animals=new Map()}
 add(v){if(!v?.id||this.animals.has(v.id))return false;this.animals.set(v.id,{id:v.id,species:v.species??"bird",name:v.name??v.species??"Động vật",population:Math.max(0,Math.trunc(v.population??1)),health:Math.max(0,Math.min(100,v.health??85)),habitat:v.habitat??"park",food:Math.max(0,Math.min(100,v.food??70)),status:"stable"});return this.get(v.id)}
 get(id){const a=this.animals.get(id);return a?{...a}:null}
 all(){return [...this.animals.values()].map(a=>({...a}))}
 tick(){for(const a of this.animals.values()){a.food=Math.max(0,a.food-0.015);a.health=Math.max(0,Math.min(100,a.health+(a.food>20?0.015:-0.08)));a.status=a.health<30?"at-risk":"stable"}}
 snapshot(){return this.all()}
 restore(rows=[]){this.animals.clear();for(const a of rows)this.add(a)}
}
export class InteractionPointSystem {
 constructor(events){this.events=events;this.points=new Map()}
 register(v){if(!v?.id||this.points.has(v.id)||!Number.isInteger(v.x)||!Number.isInteger(v.y))return false;const p={id:v.id,name:v.name??v.id,type:v.type??"generic",x:v.x,y:v.y,radius:Math.max(.2,Number(v.radius)||1),buildingId:v.buildingId??null};this.points.set(p.id,p);return {...p}}
 all(){return [...this.points.values()].map(p=>({...p}))}
 nearest(x,y,type=null){return this.all().filter(p=>!type||p.type===type).map(p=>({...p,distance:Math.hypot(p.x-x,p.y-y)})).sort((a,b)=>a.distance-b.distance)[0]??null}
 at(x,y){return this.all().filter(p=>Math.hypot(p.x-x,p.y-y)<=p.radius)}
 snapshot(){return this.all()}
 restore(rows=[]){this.points.clear();for(const p of rows)this.register(p)}
}
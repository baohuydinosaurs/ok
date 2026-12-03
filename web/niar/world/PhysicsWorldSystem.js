export class PhysicsWorldSystem {
 constructor(){this.bodies=new Map()}
 add(id,v={}){if(!id||this.bodies.has(id))return false;this.bodies.set(id,{x:Number(v.x)||0,y:Number(v.y)||0,vx:Number(v.vx)||0,vy:Number(v.vy)||0,mass:Math.max(.1,Number(v.mass)||1),static:!!v.static});return this.get(id)}
 get(id){const b=this.bodies.get(id);return b?{...b}:null}
 step(seconds){const dt=Math.max(0,Math.min(.1,Number(seconds)||0));for(const b of this.bodies.values())if(!b.static){b.x+=b.vx*dt;b.y+=b.vy*dt;b.vx*=.92;b.vy*=.92}}
 snapshot(){return [...this.bodies.entries()].map(([id,b])=>[id,{...b}])}
 restore(rows=[]){this.bodies=new Map(rows.map(([id,b])=>[id,{...b}]))}
}
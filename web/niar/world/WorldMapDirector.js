export class WorldMapDirector {
 constructor({clock,grid,objects,camera,streaming,events}){Object.assign(this,{clock,grid,objects,camera,streaming,events});this.lastStream=null}
 update(){const c=this.camera.get(),center={x:-c.x/(32*c.zoom)+6,y:-c.y/(32*c.zoom)+4};this.lastStream=this.streaming.update(center);return this.lastStream}
 snapshot(){return {lastStream:this.lastStream}}
 restore(v={}){this.lastStream=v.lastStream??null}
}
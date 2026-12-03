import {NPCAgingSystem} from "../npc/NPCAgingSystem.js";
import {NPCBirthSystem} from "../npc/NPCBirthSystem.js";
import {NPCChildDevelopment} from "../npc/NPCChildDevelopment.js";
import {NPCParentingSystem} from "../npc/NPCParentingSystem.js";
import {NPCEducationProgression} from "../npc/NPCEducationProgression.js";
import {NPCLifeStageSystem} from "../npc/NPCLifeStageSystem.js";
import {NPCInheritanceSystem} from "../npc/NPCInheritanceSystem.js";
import {NPCDeathSystem} from "../npc/NPCDeathSystem.js";
import {NPCLegacySystem} from "../npc/NPCLegacySystem.js";
export class LifeCycleDirector {
 constructor({entities,families,relationships,memories,events,initializeResident,maxPopulation=1000}){Object.assign(this,{entities,events});this.aging=new NPCAgingSystem(entities,events);this.births=new NPCBirthSystem({entities,families,relationships,events,initializeResident,maxPopulation});this.children=new NPCChildDevelopment(entities,events);this.parenting=new NPCParentingSystem({entities,families,relationships,events});this.education=new NPCEducationProgression(entities,events);this.stages=new NPCLifeStageSystem(entities,events);this.inheritance=new NPCInheritanceSystem(entities,families,events);this.deaths=new NPCDeathSystem(entities,events,this.inheritance);this.legacy=new NPCLegacySystem(memories,events);this.lastDay=0}
 tick(day,minute){if(day===this.lastDay)return;this.lastDay=day;this.aging.tick(day);this.stages.update();this.children.tick(day);for(const n of this.entities.all().filter(x=>x.kind==="npc"&&x.status!=="deceased"&&(x.age??18)>=100)){this.legacy.create(n.id,{title:"Di sản cuộc đời",summary:"Một cuộc đời đã đi qua nhiều thế hệ.",minute});this.deaths.mark(n.id,minute,"old-age")}}
 createBirth(options){return this.births.create(options)}
 snapshot(){return {aging:this.aging.snapshot(),births:this.births.snapshot(),children:this.children.snapshot(),parenting:this.parenting.snapshot(),education:this.education.snapshot(),stages:this.stages.snapshot(),inheritance:this.inheritance.snapshot(),deaths:this.deaths.snapshot(),legacy:this.legacy.snapshot(),lastDay:this.lastDay}}
 restore(v={}){this.aging.restore(v.aging??{});this.births.restore(v.births??{});this.children.restore(v.children??[]);this.parenting.restore(v.parenting??[]);this.education.restore(v.education??[]);this.stages.restore(v.stages??[]);this.inheritance.restore(v.inheritance??[]);this.deaths.restore(v.deaths??[]);this.legacy.restore(v.legacy??[]);this.lastDay=v.lastDay??0}
}
import {NPCSpatialIndex} from "../npc/NPCSpatialIndex.js";
import {CollisionSystem} from "./CollisionSystem.js";
import {NPCNavigationSystem} from "../npc/NPCNavigationSystem.js";
import {NPCMovementSystem} from "../npc/NPCMovementSystem.js";
import {NPCAnimationSystem} from "../npc/NPCAnimationSystem.js";
import {InteractionPointSystem} from "./InteractionPointSystem.js";
import {BuildingMapLinkSystem} from "../building/BuildingMapLinkSystem.js";
import {NPCDestinationSystem} from "../npc/NPCDestinationSystem.js";
import {CrowdSimulationSystem} from "./CrowdSimulationSystem.js";
export class WorldSimulationDirector {
 constructor({entities,grid,objects,pathfinding,buildings,events}){Object.assign(this,{entities,grid,objects,events});this.spatial=new NPCSpatialIndex();this.collision=new CollisionSystem(grid,objects,this.spatial);this.navigation=new NPCNavigationSystem(pathfinding,events);this.movement=new NPCMovementSystem(entities,this.collision,this.navigation,events);this.animation=new NPCAnimationSystem();this.interactionPoints=new InteractionPointSystem(events);this.buildingLinks=new BuildingMapLinkSystem(buildings,objects,this.interactionPoints,events);this.destinations=new NPCDestinationSystem(entities,this.interactionPoints,this.navigation,events);this.crowd=new CrowdSimulationSystem({entities,spatial:this.spatial,navigation:this.navigation,movement:this.movement,animation:this.animation,events});this.seedPoints()}
 seedPoints(){for(const p of [{id:"point-home",name:"Khu dân cư",type:"home",x:3,y:5},{id:"point-work",name:"Khu văn phòng",type:"work",x:12,y:5},{id:"point-park",name:"Công viên",type:"park",x:5,y:4},{id:"point-plaza",name:"Quảng trường",type:"plaza",x:13,y:6}])this.interactionPoints.register(p);this.buildingLinks.link("building-home-a","map-building-home","point-home");this.buildingLinks.link("building-plaza","map-plaza","point-plaza")}
 tick(seconds){this.destinations.update();this.crowd.tick(seconds)}
 setDestination(id,pointId){return this.destinations.assign(id,pointId)}
 snapshot(){return {navigation:this.navigation.snapshot(),movement:this.movement.snapshot(),animation:this.animation.snapshot(),points:this.interactionPoints.snapshot(),links:this.buildingLinks.snapshot(),destinations:this.destinations.snapshot(),crowd:this.crowd.snapshot()}}
 restore(v={}){this.interactionPoints.restore(v.points??this.interactionPoints.snapshot());this.buildingLinks.restore(v.links??[]);this.navigation.restore(v.navigation??[]);this.movement.restore(v.movement??[]);this.animation.restore(v.animation??[]);this.destinations.restore(v.destinations??{});this.crowd.restore(v.crowd??{})}
}
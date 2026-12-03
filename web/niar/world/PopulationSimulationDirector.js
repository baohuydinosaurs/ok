import {NPCPopulationManager} from "../npc/NPCPopulationManager.js";
import {NPCSpawnSystem} from "../npc/NPCSpawnSystem.js";
import {NPCDespawnSystem} from "../npc/NPCDespawnSystem.js";
import {NPCDemographicSystem} from "../npc/NPCDemographicSystem.js";
import {NPCMigrationSystem} from "../npc/NPCMigrationSystem.js";
import {NPCHousingDemandSystem} from "../npc/NPCHousingDemandSystem.js";
import {NPCUnemploymentSystem} from "../npc/NPCUnemploymentSystem.js";
import {NPCHealthSimulation} from "../npc/NPCHealthSimulation.js";
import {NPCDeathStatistics} from "../npc/NPCDeathStatistics.js";
export class PopulationSimulationDirector {
 constructor({entities,housing,employment,lifeCycle,initializeResident,events,maxPopulation=1000}){this.population=new NPCPopulationManager(entities,{limit:maxPopulation});this.spawn=new NPCSpawnSystem({entities,population:this.population,initializeResident,events});this.despawn=new NPCDespawnSystem(entities,events);this.demographics=new NPCDemographicSystem(entities);this.migration=new NPCMigrationSystem(entities,events);this.housing=new NPCHousingDemandSystem(entities,housing);this.unemployment=new NPCUnemploymentSystem(entities,employment,events);this.health=new NPCHealthSimulation(entities,events);this.deathStats=new NPCDeathStatistics(entities,lifeCycle.deaths);this.lastDay=0}
 tick(day){if(day===this.lastDay)return;this.lastDay=day;this.housing.calculate();this.unemployment.update();this.health.tick(day)}
 stats(){return this.population.stats()}
 snapshot(){return {spawn:this.spawn.snapshot(),despawn:this.despawn.snapshot(),housing:this.housing.snapshot(),unemployment:this.unemployment.snapshot(),health:this.health.snapshot(),lastDay:this.lastDay}}
 restore(v={}){this.spawn.restore(v.spawn??{});this.despawn.restore(v.despawn??[]);this.housing.restore(v.housing??{});this.unemployment.restore(v.unemployment??[]);this.health.restore(v.health??[]);this.lastDay=v.lastDay??0}
}
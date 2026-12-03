import {NPCPersonalityGenerator} from "../npc/NPCPersonalityGenerator.js";
import {NPCBiographySystem} from "../npc/NPCBiographySystem.js";
import {NPCPreferenceSystem} from "../npc/NPCPreferenceSystem.js";
import {NPCHobbySystem} from "../npc/NPCHobbySystem.js";
import {NPCDailyNeedsPlanner} from "../npc/NPCDailyNeedsPlanner.js";
import {NPCRelationshipCompatibility} from "../npc/NPCRelationshipCompatibility.js";
import {NPCHouseholdFormation} from "../npc/NPCHouseholdFormation.js";
import {NPCCommunityParticipation} from "../npc/NPCCommunityParticipation.js";
import {NPCLifeStoryGenerator} from "../npc/NPCLifeStoryGenerator.js";
export class NPCProfileDirector {
 constructor({entities,personality,relationships,memories,families,households,housing,groups,events}){this.entities=entities;this.personalityGenerator=new NPCPersonalityGenerator(personality);this.biographies=new NPCBiographySystem(entities,memories);this.preferences=new NPCPreferenceSystem();this.hobbies=new NPCHobbySystem(events);this.dailyPlans=new NPCDailyNeedsPlanner(entities,this.preferences);this.compatibility=new NPCRelationshipCompatibility(relationships,personality,this.preferences);this.householdFormation=new NPCHouseholdFormation(entities,families,households,housing,events);this.participation=new NPCCommunityParticipation(groups,events);this.stories=new NPCLifeStoryGenerator(entities,this.biographies,this.hobbies,relationships)}
 tick(){for(const n of this.entities.all())if(n.kind==="npc"&&n.status!=="deceased"){this.personalityGenerator.ensure(n.id);this.preferences.ensure(n.id);this.biographies.ensure(n.id)}}
 snapshot(){return {biographies:this.biographies.snapshot(),preferences:this.preferences.snapshot(),hobbies:this.hobbies.snapshot(),dailyPlans:this.dailyPlans.snapshot(),participation:this.participation.snapshot()}}
 restore(v={}){this.biographies.restore(v.biographies??[]);this.preferences.restore(v.preferences??[]);this.hobbies.restore(v.hobbies??[]);this.dailyPlans.restore(v.dailyPlans??[]);this.participation.restore(v.participation??[])}
}
import {NPCGoalSystem} from "../npc/NPCGoalSystem.js";
import {NPCPersonalitySystem} from "../npc/NPCPersonalitySystem.js";
import {NPCEmotionSystem} from "../npc/NPCEmotionSystem.js";
import {NPCDecisionSystem} from "../npc/NPCDecisionSystem.js";
import {NPCRoutinePlanner} from "../npc/NPCRoutinePlanner.js";
import {NPCActivityPlanner} from "../npc/NPCActivityPlanner.js";
import {NPCMemoryRecallSystem} from "../npc/NPCMemoryRecallSystem.js";
import {NPCConflictSystem} from "../npc/NPCConflictSystem.js";
import {NPCAutonomySystem} from "../npc/NPCAutonomySystem.js";
import {SocialLifeDirector} from "./SocialLifeDirector.js";
import {NPCProfileDirector} from "./NPCProfileDirector.js";
export class LifeSimulationDirector {
 constructor({entities,needs,memories,relationships,schedule,activities,navigation,conversations,groups,clock,events,households,housing}){Object.assign(this,{entities,needs,memories,relationships,schedule,events});this.goals=new NPCGoalSystem(events);this.personality=new NPCPersonalitySystem();this.emotions=new NPCEmotionSystem(events);this.decisions=new NPCDecisionSystem({goals:this.goals,personality:this.personality,emotions:this.emotions,memories});this.routines=new NPCRoutinePlanner(schedule,events);this.activityPlanner=new NPCActivityPlanner({entities,needs,goals:this.goals,memories,activities,navigation,events});this.activityPlanner.emotions=this.emotions;this.recall=new NPCMemoryRecallSystem(memories);this.conflicts=new NPCConflictSystem({entities,relationships,emotions:this.emotions,events});this.autonomy=new NPCAutonomySystem({entities,decisions:this.decisions,routines:this.routines,planner:this.activityPlanner,emotions:this.emotions,events});this.conflictAccumulator=0;this.social=new SocialLifeDirector({entities,relationships,emotions:this.emotions,memories,conversations,groups,events,clock});this.profiles=new NPCProfileDirector({entities,personality:this.personality,relationships,memories,families:this.social.families,households,housing,groups,events})}
 tick(seconds,clock){const minutes=seconds*Math.max(0,clock.speed??1)/60;this.emotions.tick(minutes);this.profiles.tick();for(const npc of this.entities.all().filter(n=>n.kind==="npc")){this.personality.ensure(npc.id);this.emotions.ensure(npc.id)}this.autonomy.tick(seconds,clock);this.conflictAccumulator+=Math.max(0,seconds);if(this.conflictAccumulator>=5){this.conflictAccumulator%=5;this.conflicts.tick()}this.social.tick(seconds)}
 snapshot(){return {goals:this.goals.snapshot(),personality:this.personality.snapshot(),emotions:this.emotions.snapshot(),routines:this.routines.snapshot(),conflicts:this.conflicts.snapshot(),autonomy:this.autonomy.snapshot(),conflictAccumulator:this.conflictAccumulator,social:this.social.snapshot(),profiles:this.profiles.snapshot()}}
 restore(v={}){this.goals.restore(v.goals??[]);this.personality.restore(v.personality??[]);this.emotions.restore(v.emotions??[]);this.routines.restore(v.routines??[]);this.conflicts.restore(v.conflicts??[]);this.conflictAccumulator=v.conflictAccumulator??0;this.autonomy.restore(v.autonomy??{});this.social.restore(v.social??{});this.profiles.restore(v.profiles??{})}
}
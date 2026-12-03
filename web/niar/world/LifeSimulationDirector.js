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
import {NPCEmotionExpressionSystem} from "../npc/NPCEmotionExpressionSystem.js";
import {NPCMoodDynamicsSystem} from "../npc/NPCMoodDynamicsSystem.js";
import {NPCEmotionalMemorySystem} from "../npc/NPCEmotionalMemorySystem.js";
import {NPCGestureSystem} from "../npc/NPCGestureSystem.js";
import {NPCBodyLanguageSystem} from "../npc/NPCBodyLanguageSystem.js";
import {NPCMoodTriggerSystem} from "../npc/NPCMoodTriggerSystem.js";
import {NPCEmotionalRegulationSystem} from "../npc/NPCEmotionalRegulationSystem.js";
import {NPCSocialSignalSystem} from "../npc/NPCSocialSignalSystem.js";
import {NPCVoiceProfileSystem} from "../npc/NPCVoiceProfileSystem.js";
import {NPCAdvancedDialogueSystem} from "../npc/NPCAdvancedDialogueSystem.js";
import {NPCConversationTopicSystem} from "../npc/NPCConversationTopicSystem.js";
import {NPCRumorSystem} from "../npc/NPCRumorSystem.js";
import {NPCSecretSystem} from "../npc/NPCSecretSystem.js";
import {NPCTrustEvolutionSystem} from "../npc/NPCTrustEvolutionSystem.js";
import {NPCSocialInteractionDirector} from "../npc/NPCSocialInteractionDirector.js";
import {NPCVoiceStyleDynamicsSystem} from "../npc/NPCVoiceStyleDynamicsSystem.js";
import {NPCSpeechPatternSystem} from "../npc/NPCSpeechPatternSystem.js";
import {NPCDialogueContextSystem} from "../npc/NPCDialogueContextSystem.js";
import {NPCDialogueResponseSystem} from "../npc/NPCDialogueResponseSystem.js";
import {NPCConversationTurnSystem} from "../npc/NPCConversationTurnSystem.js";
import {NPCConversationTopicMemory} from "../npc/NPCConversationTopicMemory.js";
import {NPCSmallTalkSystem} from "../npc/NPCSmallTalkSystem.js";
import {NPCQuestionGenerationSystem} from "../npc/NPCQuestionGenerationSystem.js";
import {NPCActiveListeningSystem} from "../npc/NPCActiveListeningSystem.js";
import {NPCConversationEndingSystem} from "../npc/NPCConversationEndingSystem.js";
import {NPCSocialEtiquetteSystem} from "../npc/NPCSocialEtiquetteSystem.js";
import {NPCRumorPropagationSystem} from "../npc/NPCRumorPropagationSystem.js";
import {NPCRumorVerificationSystem} from "../npc/NPCRumorVerificationSystem.js";
import {NPCSecretDiscoverySystem} from "../npc/NPCSecretDiscoverySystem.js";
import {NPCTrustRepairSystem} from "../npc/NPCTrustRepairSystem.js";
import {NPCTrustDecaySystem} from "../npc/NPCTrustDecaySystem.js";
import {NPCRelationshipConflictSystem} from "../npc/NPCRelationshipConflictSystem.js";
import {NPCApologySystem} from "../npc/NPCApologySystem.js";
import {NPCBoundarySystem} from "../npc/NPCBoundarySystem.js";
import {NPCGroupBehaviorSystem} from "../npc/NPCGroupBehaviorSystem.js";
import {NPCGroupConversationSystem} from "../npc/NPCGroupConversationSystem.js";
import {NPCSocialReputationSystem} from "../npc/NPCSocialReputationSystem.js";
import {NPCStatusDynamicsSystem} from "../npc/NPCStatusDynamicsSystem.js";
import {NPCSocialNormSystem} from "../npc/NPCSocialNormSystem.js";
import {NPCCooperationSystem} from "../npc/NPCCooperationSystem.js";
import {NPCCompetitionSystem} from "../npc/NPCCompetitionSystem.js";
import {NPCEmpathySystem} from "../npc/NPCEmpathySystem.js";
import {NPCPersuasionSystem} from "../npc/NPCPersuasionSystem.js";
import {NPCDeceptionDetectionSystem} from "../npc/NPCDeceptionDetectionSystem.js";
import {NPCSocialEventPlanner} from "../npc/NPCSocialEventPlanner.js";
import {NPCCommunityRoleSystem} from "../npc/NPCCommunityRoleSystem.js";
import {NPCInteractionHistorySystem} from "../npc/NPCInteractionHistorySystem.js";
import {NPCSocialCooldownSystem} from "../npc/NPCSocialCooldownSystem.js";
import {NPCHumanBehaviorDirector} from "../npc/NPCHumanBehaviorDirector.js";
import {NPCSocialBehaviorRulesSystem} from "../npc/NPCSocialBehaviorRulesSystem.js";
export class LifeSimulationDirector {
 constructor({entities,needs,memories,relationships,schedule,activities,navigation,conversations,groups,clock,events,households,housing}){Object.assign(this,{entities,needs,memories,relationships,schedule,events});this.goals=new NPCGoalSystem(events);this.personality=new NPCPersonalitySystem();this.emotions=new NPCEmotionSystem(events);this.expressions=new NPCEmotionExpressionSystem(this.emotions,events);this.moods=new NPCMoodDynamicsSystem(this.emotions,events);this.emotionalMemories=new NPCEmotionalMemorySystem(memories,events);this.gestures=new NPCGestureSystem(events);this.bodyLanguage=new NPCBodyLanguageSystem(this.emotions,this.personality,events);this.moodTriggers=new NPCMoodTriggerSystem(this.moods,events);this.emotionalRegulation=new NPCEmotionalRegulationSystem(this.emotions,events);this.socialSignals=new NPCSocialSignalSystem(this.bodyLanguage,this.gestures,events);this.decisions=new NPCDecisionSystem({goals:this.goals,personality:this.personality,emotions:this.emotions,memories});this.routines=new NPCRoutinePlanner(schedule,events);this.activityPlanner=new NPCActivityPlanner({entities,needs,goals:this.goals,memories,activities,navigation,events});this.activityPlanner.emotions=this.emotions;this.recall=new NPCMemoryRecallSystem(memories);this.conflicts=new NPCConflictSystem({entities,relationships,emotions:this.emotions,events});this.autonomy=new NPCAutonomySystem({entities,decisions:this.decisions,routines:this.routines,planner:this.activityPlanner,emotions:this.emotions,events});this.conflictAccumulator=0;this.social=new SocialLifeDirector({entities,relationships,emotions:this.emotions,memories,conversations,groups,events,clock});this.profiles=new NPCProfileDirector({entities,personality:this.personality,relationships,memories,families:this.social.families,households,housing,groups,events});this.batch19={NPCEmotionExpressionSystem:this.expressions,NPCMoodDynamicsSystem:this.moods,NPCEmotionalMemorySystem:this.emotionalMemories,NPCGestureSystem:this.gestures,NPCBodyLanguageSystem:this.bodyLanguage,NPCMoodTriggerSystem:this.moodTriggers,NPCEmotionalRegulationSystem:this.emotionalRegulation,NPCSocialSignalSystem:this.socialSignals,nPCVoiceProfileSystem:new NPCVoiceProfileSystem({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations}),
nPCAdvancedDialogueSystem:new NPCAdvancedDialogueSystem({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations}),
nPCConversationTopicSystem:new NPCConversationTopicSystem({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations}),
nPCRumorSystem:new NPCRumorSystem({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations}),
nPCSecretSystem:new NPCSecretSystem({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations}),
nPCTrustEvolutionSystem:new NPCTrustEvolutionSystem({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations}),
nPCSocialInteractionDirector:new NPCSocialInteractionDirector({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations}),
nPCVoiceStyleDynamicsSystem:new NPCVoiceStyleDynamicsSystem({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations}),
nPCSpeechPatternSystem:new NPCSpeechPatternSystem({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations}),
nPCDialogueContextSystem:new NPCDialogueContextSystem({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations}),
nPCDialogueResponseSystem:new NPCDialogueResponseSystem({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations}),
nPCConversationTurnSystem:new NPCConversationTurnSystem({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations}),
nPCConversationTopicMemory:new NPCConversationTopicMemory({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations}),
nPCSmallTalkSystem:new NPCSmallTalkSystem({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations}),
nPCQuestionGenerationSystem:new NPCQuestionGenerationSystem({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations}),
nPCActiveListeningSystem:new NPCActiveListeningSystem({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations}),
nPCConversationEndingSystem:new NPCConversationEndingSystem({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations}),
nPCSocialEtiquetteSystem:new NPCSocialEtiquetteSystem({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations}),
nPCRumorPropagationSystem:new NPCRumorPropagationSystem({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations}),
nPCRumorVerificationSystem:new NPCRumorVerificationSystem({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations}),
nPCSecretDiscoverySystem:new NPCSecretDiscoverySystem({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations}),
nPCTrustRepairSystem:new NPCTrustRepairSystem({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations}),
nPCTrustDecaySystem:new NPCTrustDecaySystem({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations}),
nPCRelationshipConflictSystem:new NPCRelationshipConflictSystem({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations}),
nPCApologySystem:new NPCApologySystem({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations}),
nPCBoundarySystem:new NPCBoundarySystem({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations}),
nPCGroupBehaviorSystem:new NPCGroupBehaviorSystem({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations}),
nPCGroupConversationSystem:new NPCGroupConversationSystem({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations}),
nPCSocialReputationSystem:new NPCSocialReputationSystem({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations}),
nPCStatusDynamicsSystem:new NPCStatusDynamicsSystem({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations}),
nPCSocialNormSystem:new NPCSocialNormSystem({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations}),
nPCCooperationSystem:new NPCCooperationSystem({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations}),
nPCCompetitionSystem:new NPCCompetitionSystem({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations}),
nPCEmpathySystem:new NPCEmpathySystem({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations}),
nPCPersuasionSystem:new NPCPersuasionSystem({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations}),
nPCDeceptionDetectionSystem:new NPCDeceptionDetectionSystem({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations}),
nPCSocialEventPlanner:new NPCSocialEventPlanner({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations}),
nPCCommunityRoleSystem:new NPCCommunityRoleSystem({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations}),
nPCInteractionHistorySystem:new NPCInteractionHistorySystem({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations}),
nPCSocialCooldownSystem:new NPCSocialCooldownSystem({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations}),
nPCHumanBehaviorDirector:new NPCHumanBehaviorDirector({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations}),
nPCSocialBehaviorRulesSystem:new NPCSocialBehaviorRulesSystem({events,clock,emotions:this.emotions,personality:this.personality,relationships,memories,groups,conversations})};this.batch19.NPCSocialInteractionDirector.trust=this.batch19.NPCTrustEvolutionSystem;this.batch19.NPCSocialInteractionDirector.etiquette=this.batch19.NPCSocialEtiquetteSystem;this.batch19.NPCSocialInteractionDirector.history=this.batch19.NPCInteractionHistorySystem;this.batch19.NPCSocialInteractionDirector.emotions=this.emotions;this.batch19.NPCHumanBehaviorDirector.emotions=this.emotions;this.batch19.NPCEmpathySystem.personality=this.personality;this.batch19.NPCPersuasionSystem.trust=this.batch19.NPCTrustEvolutionSystem;this.batch19.NPCPersuasionSystem.personality=this.personality;}
 tick(seconds,clock){const minutes=seconds*Math.max(0,clock.speed??1)/60;this.emotions.tick(minutes);this.moods.tick(minutes);this.profiles.tick();for(const npc of this.entities.all().filter(n=>n.kind==="npc")){this.personality.ensure(npc.id);this.emotions.ensure(npc.id);this.expressions.evaluate(npc.id);this.bodyLanguage.evaluate(npc.id,{minute:(clock.day-1)*1440+clock.minuteOfDay})}this.autonomy.tick(seconds,clock);this.conflictAccumulator+=Math.max(0,seconds);if(this.conflictAccumulator>=5){this.conflictAccumulator%=5;this.conflicts.tick()}this.social.tick(seconds);this.batch19.NPCSocialInteractionDirector.tick(seconds)}
 snapshot(){return {goals:this.goals.snapshot(),personality:this.personality.snapshot(),emotions:this.emotions.snapshot(),expressions:this.expressions.snapshot(),moods:this.moods.snapshot(),emotionalMemories:this.emotionalMemories.snapshot(),gestures:this.gestures.snapshot(),bodyLanguage:this.bodyLanguage.snapshot(),moodTriggers:this.moodTriggers.snapshot(),emotionalRegulation:this.emotionalRegulation.snapshot(),socialSignals:this.socialSignals.snapshot(),routines:this.routines.snapshot(),conflicts:this.conflicts.snapshot(),autonomy:this.autonomy.snapshot(),conflictAccumulator:this.conflictAccumulator,social:this.social.snapshot(),profiles:this.profiles.snapshot(),batch19:Object.fromEntries(Object.entries(this.batch19).map(([k,v])=>[k,typeof v.snapshot==="function"?v.snapshot():null]))}}
 restore(v={}){this.goals.restore(v.goals??[]);this.personality.restore(v.personality??[]);this.emotions.restore(v.emotions??[]);this.expressions.restore(v.expressions??[]);this.moods.restore(v.moods??{});this.emotionalMemories.restore(v.emotionalMemories??[]);this.gestures.restore(v.gestures??{});this.bodyLanguage.restore(v.bodyLanguage??[]);this.moodTriggers.restore(v.moodTriggers??[]);this.emotionalRegulation.restore(v.emotionalRegulation??[]);this.socialSignals.restore(v.socialSignals??[]);this.routines.restore(v.routines??[]);this.conflicts.restore(v.conflicts??[]);this.conflictAccumulator=v.conflictAccumulator??0;this.autonomy.restore(v.autonomy??{});this.social.restore(v.social??{});this.profiles.restore(v.profiles??{});for(const [k,state] of Object.entries(v.batch19??{})){const module=this.batch19[k];if(state!==null&&module&&typeof module.restore==="function")module.restore(state)}}
}
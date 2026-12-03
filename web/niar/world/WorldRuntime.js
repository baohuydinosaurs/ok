import {EventBus} from "../core/EventBus.js";
import {SimulationClock} from "../core/SimulationClock.js";
import {EntityRegistry} from "../core/EntityRegistry.js";
import {NeedsSystem} from "../npc/NeedsSystem.js";
import {ScheduleSystem} from "../npc/ScheduleSystem.js";
import {RelationshipGraph} from "../npc/RelationshipGraph.js";
import {MemoryStore} from "../npc/MemoryStore.js";
import {UtilityBrain} from "../npc/UtilityBrain.js";
import {BehaviorPlanner} from "../npc/BehaviorPlanner.js";
import {InteractionResolver} from "../npc/InteractionResolver.js";
import {DialogueEngine} from "../npc/DialogueEngine.js";
import {ConversationSystem} from "../npc/ConversationSystem.js";
import {NPCPerceptionSystem} from "../npc/NPCPerceptionSystem.js";
import {SocialNetworkAnalyzer} from "../npc/SocialNetworkAnalyzer.js";
import {CommunityGoalSystem} from "../community/CommunityGoalSystem.js";
import {GroupActivitySystem} from "../community/GroupActivitySystem.js";
import {BehaviorDirector} from "./BehaviorDirector.js";
import {LocalSaveStore} from "../persistence/LocalSaveStore.js";

export class WorldRuntime {
  constructor(){
    this.events=new EventBus();this.clock=new SimulationClock();this.entities=new EntityRegistry();
    this.needs=new NeedsSystem(this.entities,this.events);this.schedule=new ScheduleSystem(this.entities,this.events);
    this.relationships=new RelationshipGraph(this.events);this.memories=new MemoryStore(this.events);
    this.brain=new UtilityBrain();this.planner=new BehaviorPlanner();this.interactions=new InteractionResolver();
    this.dialogue=new DialogueEngine(this.relationships);this.conversations=new ConversationSystem(this.events,this.dialogue,this.relationships,this.memories,this.clock);
    this.perception=new NPCPerceptionSystem(this.entities);this.socialNetwork=new SocialNetworkAnalyzer(this.relationships);
    this.community=new CommunityGoalSystem(this.events);this.groups=new GroupActivitySystem(this.events);
    this.behavior=new BehaviorDirector({registry:this.entities,perception:this.perception,planner:this.planner,interactions:this.interactions,conversations:this.conversations,events:this.events,clock:this.clock,relationships:this.relationships,needs:this.needs,memories:this.memories,brain:this.brain});
    this.saves=new LocalSaveStore();this.lastMinute=-1;
    this.community.create({id:"campus-welcome",title:"Chào đón cư dân mới",description:"Cùng xây dựng một cộng đồng thân thiện.",target:12});
  }
  tick(seconds){
    const elapsed=this.clock.advance(seconds);
    if(elapsed){this.needs.tick(elapsed);const absolute=(this.clock.day-1)*1440+this.clock.minuteOfDay;if(absolute!==this.lastMinute){this.schedule.update(this.clock.minuteOfDay);this.lastMinute=absolute}this.events.emit("world:tick",{clock:this.clock.snapshot(),elapsed})}
    this.behavior.tick(seconds);
  }
  actForNPC(id){const npc=this.entities.get(id);if(!npc)return null;const action=this.brain.choose(npc);this.brain.execute(npc,action,this.needs);this.memories.remember(id,{tag:"autonomous_action",summary:`NPC tự chăm sóc: ${action}`,minute:(this.clock.day-1)*1440+this.clock.minuteOfDay});return action}
  meetNearest(id){
    const npc=this.entities.get(id),near=this.perception.nearby(id,12)[0]?.npc;if(!npc||!near)return null;
    const result=this.interactions.resolve(npc,near,"friendly_chat");if(!result)return null;
    this.relationships.change(npc.id,near.id,{affinity:result.affinity,trust:result.trust});
    this.needs.recover(npc.id,"social",result.socialA);this.needs.recover(near.id,"social",result.socialB);
    for(const [person,other] of [[npc,near],[near,npc]])this.memories.remember(person.id,{tag:"social_interaction",summary:result.text+" "+other.name,otherPersonId:other.id,minute:(this.clock.day-1)*1440+this.clock.minuteOfDay});
    this.events.emit("npc:social-interaction",result);return {other:near,result};
  }
  startConversation(aId,bId,topic="greeting"){
    const a=this.entities.get(aId),b=this.entities.get(bId);if(!a||!b)return null;
    return this.conversations.start(a,b,topic);
  }
  save(){return this.saves.save({clock:this.clock.snapshot(),entities:this.entities.snapshot(),relationships:this.relationships.snapshot(),memories:this.memories.snapshot(),community:this.community.snapshot(),groups:this.groups.snapshot(),conversations:this.conversations.snapshot()})}
  load(){
    const d=this.saves.load();if(!d)return false;
    this.clock.restore(d.clock);this.entities.restore(d.entities);this.relationships.restore(d.relationships);this.memories.restore(d.memories);
    this.community.restore(d.community??[]);if(!this.community.get("campus-welcome"))this.community.create({id:"campus-welcome",title:"Chào đón cư dân mới",description:"Cùng xây dựng một cộng đồng thân thiện.",target:12});
    this.groups.restore(d.groups??[]);this.conversations.restore(d.conversations??[]);
    this.lastMinute=(this.clock.day-1)*1440+this.clock.minuteOfDay;this.events.emit("world:loaded",{});return true;
  }
}
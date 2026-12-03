import {NPCFamilySystem} from "../npc/NPCFamilySystem.js";
import {NPCMarriageSystem} from "../npc/NPCMarriageSystem.js";
import {NPCFriendshipSystem} from "../npc/NPCFriendshipSystem.js";
import {NPCRomanceSystem} from "../npc/NPCRomanceSystem.js";
import {NPCConversationMemory} from "../npc/NPCConversationMemory.js";
import {NPCSocialReputation} from "../npc/NPCSocialReputation.js";
import {NPCEventSystem} from "../npc/NPCEventSystem.js";
import {NPCLifeMilestoneSystem} from "../npc/NPCLifeMilestoneSystem.js";
import {NPCGroupDynamics} from "../npc/NPCGroupDynamics.js";
export class SocialLifeDirector {
 constructor({entities,relationships,emotions,memories,conversations,groups,events,clock}){Object.assign(this,{entities,relationships,events,clock});this.families=new NPCFamilySystem(entities,events);this.marriages=new NPCMarriageSystem(entities,relationships,events);this.friendships=new NPCFriendshipSystem(relationships,events);this.romance=new NPCRomanceSystem(entities,relationships,emotions,events);this.conversationMemory=new NPCConversationMemory(memories,events,clock);this.reputation=new NPCSocialReputation(events);this.lifeEvents=new NPCEventSystem(events);this.milestones=new NPCLifeMilestoneSystem(events);this.groupDynamics=new NPCGroupDynamics(groups,relationships,events);this.accumulator=0}
 minute(){return (this.clock.day-1)*1440+this.clock.minuteOfDay}
 connectFriends(a,b){const ok=this.friendships.befriend(a,b,8);if(ok){this.reputation.adjust(a,2,"kết bạn");this.reputation.adjust(b,2,"kết bạn");this.lifeEvents.add({personId:a,otherPersonId:b,type:"friendship",title:"Kết bạn mới",minute:this.minute()});this.milestones.record(a,"first-friend","Có người bạn đầu tiên",this.minute());this.milestones.record(b,"first-friend","Có người bạn đầu tiên",this.minute())}return ok}
 startDate(a,b){const p=this.romance.date(a,b,this.minute());if(p){for(const id of [a,b])this.lifeEvents.add({personId:id,otherPersonId:id===a?b:a,type:"romance",title:"Bắt đầu hẹn hò",minute:this.minute()});this.milestones.record(a,"first-date","Buổi hẹn đầu tiên",this.minute());this.milestones.record(b,"first-date","Buổi hẹn đầu tiên",this.minute())}return p}
 marry(a,b){const u=this.marriages.marry(a,b,this.minute());if(u)for(const id of [a,b]){this.lifeEvents.add({personId:id,otherPersonId:id===a?b:a,type:"marriage",title:"Kết hôn",minute:this.minute()});this.milestones.record(id,"married","Kết hôn",this.minute())}return u}
 createFamily(id,name,members,homeId=null){return this.families.create({id,name,members,homeId})}
 tick(seconds){this.accumulator+=Math.max(0,seconds);if(this.accumulator<10)return;this.accumulator%=10;this.groupDynamics.tick();for(const n of this.entities.all().filter(x=>x.kind==="npc")){const fam=this.families.of(n.id);if(fam.length&&!this.milestones.forPerson(n.id).some(m=>m.type==="family-member"))this.milestones.record(n.id,"family-member","Là thành viên gia đình",this.minute())}}
 snapshot(){return {families:this.families.snapshot(),marriages:this.marriages.snapshot(),romance:this.romance.snapshot(),conversations:this.conversationMemory.snapshot(),reputation:this.reputation.snapshot(),events:this.lifeEvents.snapshot(),milestones:this.milestones.snapshot(),groups:this.groupDynamics.snapshot(),accumulator:this.accumulator}}
 restore(v={}){this.families.restore(v.families??[]);this.marriages.restore(v.marriages??[]);this.romance.restore(v.romance??[]);this.conversationMemory.restore(v.conversations??[]);this.reputation.restore(v.reputation??[]);this.lifeEvents.restore(v.events??{});this.milestones.restore(v.milestones??[]);this.groupDynamics.restore(v.groups??[]);this.accumulator=v.accumulator??0}
}
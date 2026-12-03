export class NPCCommunityParticipation {
 constructor(groups,events){this.groups=groups;this.events=events;this.records=new Map()}
 join(npcId,groupId){const ok=this.groups.join(groupId,npcId);if(ok){const a=this.records.get(npcId)??[];if(!a.includes(groupId))a.push(groupId);this.records.set(npcId,a);this.events?.emit("npc:community-joined",{npcId,groupId})}return ok}
 groupsFor(id){return [...(this.records.get(id)??[])]}
 snapshot(){return [...this.records.entries()].map(([id,a])=>[id,[...a]])}
 restore(rows=[]){this.records=new Map(rows.map(([id,a])=>[id,[...a]]))}
}
export class NPCRoutinePlanner {
 constructor(schedule,events){this.schedule=schedule;this.events=events;this.last=new Map()}
 plan(npc,minute){const m=((minute%1440)+1440)%1440;let type=m<360?"sleep":m<480?"prepare":m<720?"work":m<780?"lunch":m<1020?"work":m<1140?"leisure":"sleep";if(!npc.job&&type==="work")type="personal";const previous=this.last.get(npc.id);if(previous!==type){this.last.set(npc.id,type);this.events?.emit("npc:routine-changed",{npcId:npc.id,activity:type,minute:m})}return {activity:type,minute:m}}
 snapshot(){return [...this.last.entries()]}
 restore(rows=[]){this.last=new Map(rows)}
}
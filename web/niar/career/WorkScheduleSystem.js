export class WorkScheduleSystem{
 constructor(events,employment){this.events=events;this.employment=employment;this.lastKey="";this.states=new Map()}
 tick(day,minute){const key=day+":"+minute;if(key===this.lastKey)return;this.lastKey=key;for(const c of this.employment.all()){const active=minute>=c.shiftStart&&minute<c.shiftEnd,previous=this.states.get(c.npcId)??false;if(active!==previous){this.events.emit(active?"career:shift-started":"career:off-shift",{npcId:c.npcId,jobId:c.jobId,minute,day});this.states.set(c.npcId,active)}}}
}
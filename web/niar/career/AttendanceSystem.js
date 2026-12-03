export class AttendanceSystem{
 #records=new Map();
 constructor(events){this.events=events}
 #key(id,day){return id+":"+day}
 clockIn(id,day,minute){const key=this.#key(id,day);if(this.#records.has(key))return false;this.#records.set(key,{npcId:id,day,clockIn:minute,clockOut:null,status:"working",minutes:0});this.events.emit("career:clock-in",{npcId:id,day,minute});return true}
 clockOut(id,day,minute){const r=this.#records.get(this.#key(id,day));if(!r||r.clockOut!==null)return false;r.clockOut=minute;r.minutes=Math.max(0,minute-r.clockIn);r.status="completed";this.events.emit("career:clock-out",{npcId:id,day,minutes:r.minutes});return true}
 get(id,day){const r=this.#records.get(this.#key(id,day));return r?{...r}:null}
 all(){return [...this.#records.values()].map(r=>({...r}))}
 snapshot(){return this.all()}
 restore(items=[]){this.#records.clear();for(const r of items)this.#records.set(this.#key(r.npcId,r.day),{...r})}
}
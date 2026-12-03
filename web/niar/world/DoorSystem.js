export class DoorSystem {
 constructor(events){this.events=events;this.doors=new Map()}
 register(v){if(!v?.id||this.doors.has(v.id)||!v.buildingId)return false;const d={id:v.id,buildingId:v.buildingId,x:Number(v.x)||0,y:Number(v.y)||0,open:!!v.open,locked:!!v.locked};this.doors.set(d.id,d);return {...d}}
 get(id){const d=this.doors.get(id);return d?{...d}:null}
 open(id){const d=this.doors.get(id);if(!d||d.locked)return false;d.open=true;this.events?.emit("door:opened",{...d});return {...d}}
 close(id){const d=this.doors.get(id);if(!d)return false;d.open=false;this.events?.emit("door:closed",{...d});return {...d}}
 setLocked(id,value){const d=this.doors.get(id);if(!d)return false;d.locked=!!value;if(d.locked)d.open=false;this.events?.emit("door:locked",{...d});return {...d}}
 snapshot(){return [...this.doors.values()].map(d=>({...d}))}
 restore(rows=[]){this.doors.clear();for(const d of rows)this.register(d)}
}
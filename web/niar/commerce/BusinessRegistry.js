export class BusinessRegistry {
  constructor(){this.records=new Map()}
  register(v){if(!v?.id||this.records.has(v.id))return false;this.records.set(v.id,{id:v.id,name:v.name??v.id,type:v.type??"shop",location:v.location??"Trung tâm",status:v.status??"open",employees:[...(v.employees??[])],cash:Number(v.cash??500),reputation:Number(v.reputation??50)});return this.get(v.id)}
  get(id){const v=this.records.get(id);return v?{...v,employees:[...v.employees]}:null}
  all(){return [...this.records.values()].map(v=>this.get(v.id))}
  hire(id,npcId){const v=this.records.get(id);if(!v||!npcId||v.employees.includes(npcId))return false;v.employees.push(npcId);return true}
  setStatus(id,status){const v=this.records.get(id);if(!v||!["open","closed","maintenance"].includes(status))return false;v.status=status;return true}
  snapshot(){return this.all()}
  restore(rows=[]){this.records.clear();for(const v of rows)this.register(v)}
}
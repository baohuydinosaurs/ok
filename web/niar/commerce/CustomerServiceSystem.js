export class CustomerServiceSystem {
  constructor(events){this.events=events;this.tickets=new Map()}
  open(v){if(!v?.id||this.tickets.has(v.id)||!v.customerId||!v.businessId)return null;const t={id:v.id,customerId:v.customerId,businessId:v.businessId,topic:v.topic??"general",message:v.message??"",priority:Math.max(1,Math.min(5,Number(v.priority)||2)),status:"open",resolution:""};this.tickets.set(t.id,t);this.events?.emit("commerce:support-opened",{...t});return {...t}}
  resolve(id,resolution="Đã xử lý"){const t=this.tickets.get(id);if(!t||t.status!=="open")return false;t.status="resolved";t.resolution=resolution;this.events?.emit("commerce:support-resolved",{...t});return {...t}}
  all(){return [...this.tickets.values()].map(v=>({...v}))}
  snapshot(){return this.all()}
  restore(rows=[]){this.tickets.clear();for(const v of rows)this.tickets.set(v.id,{...v})}
}
export class ContractSystem {
  constructor(events){this.events=events;this.contracts=new Map()}
  create(v){if(!v?.id||this.contracts.has(v.id)||!v.partyA||!v.partyB||!(Number(v.value)>=0))return null;const c={id:v.id,partyA:v.partyA,partyB:v.partyB,description:v.description??"",value:Number(v.value),dueDay:Number(v.dueDay)||1,status:"draft"};this.contracts.set(c.id,c);return {...c}}
  sign(id,party){const c=this.contracts.get(id);if(!c||c.status==="completed"||!([c.partyA,c.partyB].includes(party)))return false;c[party===c.partyA?"signedA":"signedB"]=true;c.status=c.signedA&&c.signedB?"active":"pending-signature";this.events?.emit("commerce:contract-updated",{...c});return {...c}}
  complete(id){const c=this.contracts.get(id);if(!c||c.status!=="active")return false;c.status="completed";return {...c}}
  all(){return [...this.contracts.values()].map(v=>({...v}))}
  snapshot(){return this.all()}
  restore(rows=[]){this.contracts.clear();for(const v of rows)this.contracts.set(v.id,{...v})}
}
export class NPCFamilySystem {
 constructor(entities,events){this.entities=entities;this.events=events;this.families=new Map()}
 create({id,members=[],name="Gia đình",homeId=null}={}){if(!id||this.families.has(id))return false;const f={id,name,homeId,members:[...new Set(members)],createdAt:0};this.families.set(id,f);this.events?.emit("family:created",{...f});return {...f}}
 addMember(familyId,personId,role="member"){const f=this.families.get(familyId);if(!f||!this.entities.get(personId)||f.members.some(m=>(typeof m==="string"?m:m.id)===personId))return false;f.members.push({id:personId,role});this.events?.emit("family:member-added",{familyId,personId,role});return true}
 removeMember(familyId,personId){const f=this.families.get(familyId);if(!f)return false;f.members=f.members.filter(m=>(typeof m==="string"?m:m.id)!==personId);return true}
 of(personId){return [...this.families.values()].filter(f=>f.members.some(m=>(typeof m==="string"?m:m.id)===personId)).map(f=>({...f,members:f.members.map(m=>typeof m==="string"?m:{...m})}))}
 all(){return [...this.families.values()].map(f=>({...f,members:f.members.map(m=>typeof m==="string"?m:{...m})}))}
 snapshot(){return this.all()}
 restore(rows=[]){this.families=new Map(rows.map(f=>[f.id,{...f,members:[...f.members]}]))}
}
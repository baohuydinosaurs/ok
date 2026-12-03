export class NPCParentingSystem {
 constructor({entities,families,relationships,events}){Object.assign(this,{entities,families,relationships,events});this.care=new Map()}
 parentsOf(id){const n=this.entities.get(id);return (n?.parents??[]).map(pid=>this.entities.get(pid)).filter(p=>p&&p.status!=="deceased")}
 provideCare(parentId,childId,kind="care"){const child=this.entities.get(childId),parent=this.entities.get(parentId);if(!child||!parent||!(child.parents??[]).includes(parentId)||child.status==="deceased")return false;const row=this.care.get(childId)??{care:0,education:0,affection:0};row[kind==="education"?"education":kind==="affection"?"affection":"care"]+=1;this.care.set(childId,row);this.events?.emit("parenting:care",{parentId,childId,kind});return {...row}}
 snapshot(){return [...this.care.entries()].map(([id,v])=>[id,{...v}])}
 restore(rows=[]){this.care=new Map(rows.map(([id,v])=>[id,{...v}]))}
}
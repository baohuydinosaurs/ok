export class NPCMarriageSystem {
 constructor(entities,relationships,events){Object.assign(this,{entities,relationships,events});this.unions=new Map()}
 marry(a,b,minute=0){if(!a||!b||a===b||!this.entities.get(a)||!this.entities.get(b)||this.status(a)||this.status(b))return false;const edge=this.relationships.get(a,b);if(edge.affinity<35||edge.trust<10)return false;const id="marriage-"+[a,b].sort().join("-");const u={id,partners:[a,b],status:"married",since:minute};this.unions.set(id,u);this.relationships.change(a,b,{type:"spouse"});this.events?.emit("marriage:created",{...u});return {...u}}
 status(personId){return [...this.unions.values()].find(u=>u.status==="married"&&u.partners.includes(personId))??null}
 divorce(personId){const u=this.status(personId);if(!u)return false;u.status="divorced";this.relationships.change(...u.partners,{type:"ex-partner",affinity:-15});this.events?.emit("marriage:ended",{...u});return true}
 snapshot(){return [...this.unions.values()].map(u=>({...u,partners:[...u.partners]}))}
 restore(rows=[]){this.unions=new Map(rows.map(u=>[u.id,{...u,partners:[...u.partners]}]))}
}
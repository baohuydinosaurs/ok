export class NPCRomanceSystem {
 constructor(entities,relationships,emotions,events){Object.assign(this,{entities,relationships,emotions,events});this.pairs=new Map()}
 date(a,b,minute=0){const x=this.entities.get(a),y=this.entities.get(b);if(!x||!y||a===b||x.age<18||y.age<18)return false;const key=[a,b].sort().join("::");if(this.pairs.has(key)&&this.pairs.get(key).status==="dating")return false;const edge=this.relationships.get(a,b);if(edge.affinity<25||edge.trust<8)return false;const p={id:"romance-"+key,partners:[a,b],status:"dating",startedAt:minute,dates:1};this.pairs.set(key,p);this.relationships.change(a,b,{affinity:5,trust:3,type:"romantic"});this.emotions.change(a,{happiness:3});this.emotions.change(b,{happiness:3});this.events?.emit("romance:started",{...p});return {...p}}
 end(a,b){const p=this.pairs.get([a,b].sort().join("::"));if(!p||p.status!=="dating")return false;p.status="ended";this.events?.emit("romance:ended",{...p});return true}
 status(id){return [...this.pairs.values()].find(p=>p.status==="dating"&&p.partners.includes(id))??null}
 snapshot(){return [...this.pairs.values()].map(p=>({...p,partners:[...p.partners]}))}
 restore(rows=[]){this.pairs=new Map(rows.map(p=>[[...p.partners].sort().join("::"),{...p,partners:[...p.partners]}]))}
}
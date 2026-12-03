const defaults={sociability:50,conscientiousness:50,curiosity:50,assertiveness:50,kindness:50,orderliness:50};
export class NPCPersonalitySystem {
 constructor(){this.profiles=new Map()}
 ensure(id,traits={}){if(!this.profiles.has(id))this.profiles.set(id,{...defaults,...traits});return this.get(id)}
 get(id){const p=this.profiles.get(id);return p?{...p}:null}
 set(id,traits={}){const p={...defaults,...(this.profiles.get(id)??{}),...traits};for(const k of Object.keys(defaults))p[k]=Math.max(0,Math.min(100,Number(p[k])||0));this.profiles.set(id,p);return {...p}}
 snapshot(){return [...this.profiles.entries()].map(([id,p])=>[id,{...p}])}
 restore(rows=[]){this.profiles=new Map(rows.map(([id,p])=>[id,{...defaults,...p}]))}
}
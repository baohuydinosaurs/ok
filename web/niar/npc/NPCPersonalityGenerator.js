const traits=["sociability","conscientiousness","curiosity","assertiveness","kindness","orderliness"];
export class NPCPersonalityGenerator {
 constructor(personality){this.personality=personality}
 generate(id,seed=0){const hash=[...String(id)].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,seed>>>0);let x=hash||1;const rand=()=>{x=(x*1664525+1013904223)>>>0;return x/4294967296};const values=Object.fromEntries(traits.map(k=>[k,Math.round(20+rand()*60)]));return this.personality.set(id,values)}
 ensure(id){return this.personality.get(id)??this.generate(id)}
}
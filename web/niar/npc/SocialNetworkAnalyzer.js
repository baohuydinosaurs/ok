export class SocialNetworkAnalyzer {
  constructor(relationships){this.relationships=relationships}
  closest(personId,limit=5){return this.relationships.forPerson(personId).map(edge=>({personId:edge.a===personId?edge.b:edge.a,affinity:edge.affinity,trust:edge.trust,type:edge.type,score:edge.affinity*.65+edge.trust*.35})).sort((a,b)=>b.score-a.score).slice(0,Math.max(0,Math.min(20,limit)))}
  circles(personId){const edges=this.closest(personId,100);return {close:edges.filter(e=>e.score>=55),known:edges.filter(e=>e.score>=10&&e.score<55),strained:edges.filter(e=>e.score<0)}}
}
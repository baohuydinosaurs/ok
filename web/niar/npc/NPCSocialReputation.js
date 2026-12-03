export class NPCSocialReputation {
 constructor(events){this.events=events;this.scores=new Map()}
 get(id){return this.scores.get(id)??{score:0,positive:0,negative:0}}
 adjust(id,amount,reason="social action"){const s={...this.get(id)};const n=Math.max(-10,Math.min(10,Number(amount)||0));s.score=Math.max(-100,Math.min(100,s.score+n));if(n>0)s.positive++;if(n<0)s.negative++;this.scores.set(id,s);this.events?.emit("reputation:changed",{personId:id,...s,reason});return {...s}}
 title(id){const n=this.get(id).score;return n>=60?"Được yêu mến":n>=20?"Có uy tín":n<=-40?"Tai tiếng":"Bình thường"}
 snapshot(){return [...this.scores.entries()].map(([id,s])=>[id,{...s}])}
 restore(rows=[]){this.scores=new Map(rows.map(([id,s])=>[id,{...s}]))}
}
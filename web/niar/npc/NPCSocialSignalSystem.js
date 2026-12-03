export class NPCSocialSignalSystem {
 constructor(bodyLanguage,gestures,events=null){this.bodyLanguage=bodyLanguage;this.gestures=gestures;this.events=events;this.signals=new Map()}
 observe(observerId,targetId,context={}){const body=this.bodyLanguage.get(targetId)??this.bodyLanguage.evaluate(targetId,context);const gesture=this.gestures.current(targetId);const signal={targetId,posture:body.posture,gaze:body.gaze,movement:body.movement,gesture:gesture?.gesture??null,observedAt:Number(context.minute)||0};const rows=this.signals.get(observerId)??[];rows.push(signal);if(rows.length>30)rows.shift();this.signals.set(observerId,rows);this.events?.emit("npc:social-signal",{observerId,signal});return {...signal}}
 recent(observerId,limit=5){return (this.signals.get(observerId)??[]).slice(-Math.max(1,Math.min(20,limit))).map(x=>({...x}))}
 snapshot(){return [...this.signals].map(([id,rows])=>[id,rows.map(x=>({...x}))])}
 restore(rows=[]){this.signals=new Map(rows.map(([id,list])=>[id,list.slice(-30).map(x=>({...x}))]))}
}
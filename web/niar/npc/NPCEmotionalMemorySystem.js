export class NPCEmotionalMemorySystem {
 constructor(memoryStore,events=null){this.memoryStore=memoryStore;this.events=events;this.records=new Map()}
 remember(npcId,entry={}){
  if(npcId===undefined||npcId===null)return false;
  const item={tag:"emotional_event",summary:String(entry.summary??entry.type??"Sự kiện cảm xúc").slice(0,240),emotion:String(entry.emotion??"neutral"),intensity:Math.max(0,Math.min(100,Number(entry.intensity)||0)),otherPersonId:entry.otherPersonId??null,minute:Number(entry.minute)||0};
  const rows=this.records.get(npcId)??[];rows.push(item);if(rows.length>100)rows.shift();this.records.set(npcId,rows);
  this.memoryStore?.remember?.(npcId,{...item,importance:Math.max(1,Math.round(item.intensity/10))});this.events?.emit("npc:emotional-memory",{npcId,memory:{...item}});return {...item};
 }
 recall(npcId,emotion=null,limit=10){return (this.records.get(npcId)??[]).filter(x=>!emotion||x.emotion===emotion).slice(-Math.max(1,Math.min(50,limit))).map(x=>({...x}))}
 snapshot(){return [...this.records].map(([id,rows])=>[id,rows.map(x=>({...x}))])}
 restore(rows=[]){this.records=new Map(rows.map(([id,list])=>[id,list.slice(-100).map(x=>({...x}))]))}
}
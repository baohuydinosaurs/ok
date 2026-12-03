export class NPCConversationMemory {
 constructor(memories,events,clock=null){this.memories=memories;this.events=events;this.clock=clock;this.lines=[];events?.on("conversation:line",line=>this.record(line))}
 record(line){if(!line?.speakerId||!line?.listenerId)return false;const item={speakerId:line.speakerId,listenerId:line.listenerId,topic:line.topic??"greeting",text:String(line.text??"").slice(0,240),minute:line.minute??(this.clock?(this.clock.day-1)*1440+this.clock.minuteOfDay:0)};this.lines.push(item);if(this.lines.length>500)this.lines.shift();this.memories.remember(item.speakerId,{tag:"conversation_detail",summary:"Đã nói với "+item.listenerId+": "+item.text,otherPersonId:item.listenerId,minute:item.minute});return true}
 between(a,b,limit=10){return this.lines.filter(x=>(x.speakerId===a&&x.listenerId===b)||(x.speakerId===b&&x.listenerId===a)).slice(-limit).map(x=>({...x}))}
 snapshot(){return this.lines.map(x=>({...x}))}
 restore(rows=[]){this.lines=rows.slice(-500).map(x=>({...x}))}
}
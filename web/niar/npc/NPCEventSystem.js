export class NPCEventSystem {
 constructor(events){this.events=events;this.items=[];this.sequence=0}
 add({personId,type,title,description="",minute=0,otherPersonId=null}={}){if(!personId||!type||!title)return false;const e={id:"life-event-"+(++this.sequence),personId,type,title,description,minute,otherPersonId};this.items.push(e);if(this.items.length>400)this.items.shift();this.events?.emit("npc:life-event",{...e});return {...e}}
 forPerson(id,limit=30){return this.items.filter(e=>e.personId===id||e.otherPersonId===id).slice(-limit).reverse().map(e=>({...e}))}
 snapshot(){return {sequence:this.sequence,items:this.items.map(e=>({...e}))}}
 restore(v={}){this.sequence=v.sequence??0;this.items=(v.items??[]).slice(-400).map(e=>({...e}))}
}
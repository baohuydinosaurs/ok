export class NPCHobbySystem {
 constructor(events){this.events=events;this.hobbies=new Map()}
 add(id,hobby){if(!id||!hobby)return false;const list=this.hobbies.get(id)??[];if(list.some(x=>x.name===hobby))return false;list.push({name:String(hobby).slice(0,60),skill:0,minutes:0});this.hobbies.set(id,list);this.events?.emit("npc:hobby-added",{npcId:id,hobby});return true}
 practice(id,hobby,minutes=15){const h=(this.hobbies.get(id)??[]).find(x=>x.name===hobby);if(!h)return false;const m=Math.max(0,Math.min(240,Number(minutes)||0));h.minutes+=m;h.skill=Math.min(100,h.skill+m/30);return {...h}}
 forNPC(id){return (this.hobbies.get(id)??[]).map(x=>({...x}))}
 snapshot(){return [...this.hobbies.entries()].map(([id,v])=>[id,v.map(x=>({...x}))])}
 restore(rows=[]){this.hobbies=new Map(rows.map(([id,v])=>[id,v.map(x=>({...x}))]))}
}
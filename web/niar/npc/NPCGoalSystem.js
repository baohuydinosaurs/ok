export class NPCGoalSystem {
 constructor(events){this.events=events;this.goals=new Map()}
 add(npcId,v={}){if(!npcId||!v.type)return false;const id=v.id??"goal-"+npcId+"-"+Date.now()+"-"+this.goals.size;const g={id,npcId,type:v.type,title:v.title??v.type,priority:Math.max(1,Math.min(100,Number(v.priority)||50)),status:"active",createdAt:v.createdAt??0,targetId:v.targetId??null,deadline:v.deadline??null};this.goals.set(id,g);this.events?.emit("npc:goal-added",{...g});return {...g}}
 active(npcId){return [...this.goals.values()].filter(g=>g.npcId===npcId&&g.status==="active").sort((a,b)=>b.priority-a.priority).map(g=>({...g}))}
 complete(id){const g=this.goals.get(id);if(!g)return false;g.status="completed";this.events?.emit("npc:goal-completed",{...g});return {...g}}
 cancel(id){const g=this.goals.get(id);if(!g)return false;g.status="cancelled";return true}
 snapshot(){return [...this.goals.values()].map(g=>({...g}))}
 restore(rows=[]){this.goals=new Map(rows.map(g=>[g.id,{...g}]))}
}
export class NPCLegacySystem {
 constructor(memories,events){this.memories=memories;this.events=events;this.legacies=new Map()}
 create(npcId,{title="Di sản",summary="",minute=0}={}){if(!npcId||this.legacies.has(npcId))return false;const memories=this.memories.recent(npcId,100).slice(-12).map(m=>m.summary);const row={npcId,title,summary,memories,minute};this.legacies.set(npcId,row);this.events?.emit("npc:legacy-created",{...row});return {...row,memories:[...memories]}}
 get(id){const x=this.legacies.get(id);return x?{...x,memories:[...x.memories]}:null}
 snapshot(){return [...this.legacies.entries()].map(([id,v])=>[id,{...v,memories:[...v.memories]}])}
 restore(rows=[]){this.legacies=new Map(rows.map(([id,v])=>[id,{...v,memories:[...v.memories]}]))}
}
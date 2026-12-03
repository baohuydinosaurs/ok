export class NPCMemoryRecallSystem {
 constructor(memories){this.memories=memories}
 recall(npcId,query="",limit=5){const q=String(query).toLowerCase();return this.memories.recent(npcId,50).filter(m=>!q||[m.tag,m.summary,m.otherPersonId].join(" ").toLowerCase().includes(q)).sort((a,b)=>b.importance-a.importance||b.minute-a.minute).slice(0,Math.max(1,Math.min(20,limit)))}
 summarize(npcId,query=""){return this.recall(npcId,query,3).map(m=>m.summary)}
}
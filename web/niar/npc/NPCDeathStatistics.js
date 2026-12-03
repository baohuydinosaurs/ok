export class NPCDeathStatistics {
 constructor(entities,deathSystem){Object.assign(this,{entities,deathSystem})}
 report(){const rows=this.entities.all().filter(n=>n.kind==="npc"),dead=rows.filter(n=>n.status==="deceased"),ages=dead.map(n=>n.age??0);return {total:rows.length,living:rows.length-dead.length,deceased:dead.length,averageAgeAtDeath:ages.length?ages.reduce((a,b)=>a+b,0)/ages.length:0,byReason:dead.reduce((a,n)=>{const k=n.deathReason??"unknown";a[k]=(a[k]??0)+1;return a},{})}}
}
const clamp=n=>Math.max(0,Math.min(100,Number(n)||0));
export class UtilityBrain {
  choose(npc){const n=npc.needs??{};const options=[["drink",100-clamp(n.thirst)],["eat",100-clamp(n.hunger)],["rest",100-clamp(n.energy)],["socialize",100-clamp(n.social)],["wash",100-clamp(n.hygiene)]];options.sort((a,b)=>b[1]-a[1]);return options[0][1]>=65?options[0][0]:(npc.activity??"personal")}
  execute(npc,action,needs){const table={drink:["thirst",34],eat:["hunger",30],rest:["energy",28],socialize:["social",24],wash:["hygiene",35]};const item=table[action];return item?needs.recover(npc.id,item[0],item[1]):false}
}
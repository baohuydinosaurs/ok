export class NPCPerceptionSystem {
  constructor(registry){this.registry=registry}
  nearby(originId,radius=8) {
    const origin=this.registry.get(originId);if(!origin?.position)return [];
    const max=Math.max(0,Number(radius)||0);
    return this.registry.all().filter(n=>n.kind==="npc"&&n.id!==originId&&n.position).map(n=>({npc:n,distance:Math.hypot(n.position.x-origin.position.x,n.position.y-origin.position.y)})).filter(x=>x.distance<=max).sort((a,b)=>a.distance-b.distance);
  }
}
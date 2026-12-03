export class RoadNetwork {
  constructor(){this.nodes=new Map();this.segments=new Map();}
  addNode(node){if(!node?.id||this.nodes.has(node.id))return false;this.nodes.set(node.id,{...node});return true;}
  connect({id,from,to,length=1,lanes=2,speed=40,status="open",kind="street"}){if(!id||!this.nodes.has(from)||!this.nodes.has(to)||this.segments.has(id)||length<=0)return false;this.segments.set(id,{id,from,to,length,lanes,speed,status,kind,occupancy:0});return true;}
  get(id){return this.segments.get(id)??null;}
  all(){return [...this.segments.values()];}
  close(id,reason="maintenance"){const s=this.get(id);if(!s)return false;s.status="closed";s.reason=reason;return true;}
  open(id){const s=this.get(id);if(!s)return false;s.status="open";delete s.reason;return true;}
  setOccupancy(id,count){const s=this.get(id);if(!s)return false;s.occupancy=Math.max(0,Math.trunc(count));return true;}
  neighbors(nodeId){return this.all().filter(s=>s.status==="open"&&s.from===nodeId).map(s=>({nodeId:s.to,segmentId:s.id,cost:s.length*(1+Math.max(0,s.occupancy-s.lanes*8)/(s.lanes*8+1))}));}
  snapshot(){return {nodes:[...this.nodes.values()],segments:this.all()};}
  restore(data={}){this.nodes=new Map((data.nodes??[]).map(n=>[n.id,{...n}]));this.segments=new Map((data.segments??[]).map(s=>[s.id,{...s}]));}
}
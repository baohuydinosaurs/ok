export class IntersectionSystem {
  constructor(){this.intersections=new Map();}
  add({id,name,signalId=null,roads=[],kind="four-way"}){if(!id||this.intersections.has(id))return false;this.intersections.set(id,{id,name,signalId,roads:[...roads],kind,queues:{},lastServed:null});return true;}
  queue(id,approach,count=1){const x=this.intersections.get(id);if(!x||!approach)return false;x.queues[approach]=Math.max(0,(x.queues[approach]??0)+Math.max(0,Math.trunc(count)));return true;}
  serve(id,approach,limit=5){const x=this.intersections.get(id);if(!x||!(x.queues[approach]>0))return 0;const n=Math.min(x.queues[approach],Math.max(1,Math.trunc(limit)));x.queues[approach]-=n;x.lastServed=approach;return n;}
  all(){return [...this.intersections.values()];}
  snapshot(){return this.all().map(x=>({...x,roads:[...x.roads],queues:{...x.queues}}));}
  restore(data=[]){this.intersections=new Map(data.map(x=>[x.id,{...x,roads:[...x.roads],queues:{...x.queues}}]));}
}
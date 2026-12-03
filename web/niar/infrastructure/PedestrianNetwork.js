export class PedestrianNetwork {
  constructor(){this.paths=new Map();}
  addPath({id,from,to,length=1,surface="sidewalk",accessible=true,status="open"}){if(!id||this.paths.has(id)||!from||!to||length<=0)return false;this.paths.set(id,{id,from,to,length,surface,accessible,status});return true;}
  all(){return [...this.paths.values()];}
  setStatus(id,status){const p=this.paths.get(id);if(!p||!["open","closed","restricted"].includes(status))return false;p.status=status;return true;}
  route(from,to,{accessibleOnly=false}={}){const edges=this.all().filter(p=>p.status==="open"&&(!accessibleOnly||p.accessible));const dist=new Map([[from,0]]),prev=new Map(),left=new Set([from]);while(left.size){let u=null;for(const n of left)if(u===null||dist.get(n)<dist.get(u))u=n;left.delete(u);if(u===to)break;for(const p of edges.filter(e=>e.from===u)){const d=dist.get(u)+p.length;if(d<(dist.get(p.to)??Infinity)){dist.set(p.to,d);prev.set(p.to,{node:u,path:p.id});left.add(p.to);}}}if(!dist.has(to))return null;const paths=[];let cur=to;while(cur!==from){const p=prev.get(cur);if(!p)return null;paths.unshift(p.path);cur=p.node;}return {from,to,distance:dist.get(to),paths};}
  snapshot(){return this.all();}
  restore(data=[]){this.paths=new Map(data.map(p=>[p.id,{...p}]));}
}
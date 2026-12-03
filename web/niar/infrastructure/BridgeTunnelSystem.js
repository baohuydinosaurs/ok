export class BridgeTunnelSystem {
  constructor(){this.structures=new Map();}
  add({id,name,type="bridge",capacity=100,condition=100,status="open",roadId=null}){if(!id||this.structures.has(id)||capacity<=0)return false;this.structures.set(id,{id,name,type,capacity,condition:Math.max(0,Math.min(100,condition)),status,roadId,load:0});return true;}
  setLoad(id,load){const s=this.structures.get(id);if(!s)return false;s.load=Math.max(0,Number(load)||0);if(s.load>s.capacity)s.status="restricted";return true;}
  inspect(id){const s=this.structures.get(id);if(!s)return null;return {...s,risk:s.condition<35?"critical":s.condition<65?"watch":"normal"};}
  repair(id,amount=10){const s=this.structures.get(id);if(!s)return false;s.condition=Math.min(100,s.condition+Math.max(0,amount));if(s.condition>=65&&s.status==="restricted"&&s.load<=s.capacity)s.status="open";return true;}
  all(){return [...this.structures.values()];}
  snapshot(){return this.all().map(s=>({...s}));}
  restore(data=[]){this.structures=new Map(data.map(s=>[s.id,{...s}]));}
}
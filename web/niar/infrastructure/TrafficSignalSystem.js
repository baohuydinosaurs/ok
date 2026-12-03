export class TrafficSignalSystem {
  constructor(){this.signals=new Map();}
  add({id,intersectionId,phases=[{name:"north-south",duration:30},{name:"east-west",duration:30}],offset=0}){if(!id||this.signals.has(id)||!phases.length||phases.some(p=>p.duration<=0))return false;this.signals.set(id,{id,intersectionId,phases:phases.map(p=>({...p})),elapsed:Math.max(0,offset),phaseIndex:0});return true;}
  tick(seconds=1){for(const s of this.signals.values()){s.elapsed+=seconds;let guard=0;while(s.elapsed>=s.phases[s.phaseIndex].duration&&guard++<100){s.elapsed-=s.phases[s.phaseIndex].duration;s.phaseIndex=(s.phaseIndex+1)%s.phases.length;}}}
  state(id){const s=this.signals.get(id);if(!s)return null;return {...s,current:s.phases[s.phaseIndex].name,remaining:Math.max(0,s.phases[s.phaseIndex].duration-s.elapsed)};}
  all(){return [...this.signals.keys()].map(id=>this.state(id));}
  snapshot(){return [...this.signals.values()].map(s=>({...s,phases:s.phases.map(p=>({...p}))}));}
  restore(data=[]){this.signals=new Map(data.map(s=>[s.id,{...s,phases:s.phases.map(p=>({...p}))}]));}
}
export class NoiseSystem {
 constructor(events){this.events=events;this.sources=new Map();this.readings=new Map()}
 addSource(v){if(!v?.id||this.sources.has(v.id))return false;this.sources.set(v.id,{id:v.id,zone:v.zone??"central",decibels:Math.max(0,Number(v.decibels)||0),active:v.active!==false});return true}
 measure(zone){const levels=[...this.sources.values()].filter(s=>s.zone===zone&&s.active).map(s=>s.decibels);const energy=levels.reduce((sum,db)=>sum+10**(db/10),0);const db=energy?Math.round(10*Math.log10(energy)):25;const status=db<55?"quiet":db<70?"moderate":db<85?"loud":"very-loud";const r={zone,decibels:db,status};this.readings.set(zone,r);return {...r}}
 all(){return [...this.readings.values()].map(v=>({...v}))}
 snapshot(){return {sources:[...this.sources.values()].map(v=>({...v})),readings:this.all()}}
 restore(d={}){this.sources.clear();this.readings.clear();for(const v of d.sources??[])this.addSource(v);for(const v of d.readings??[])this.readings.set(v.zone,{...v})}
}
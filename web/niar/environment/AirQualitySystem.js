export class AirQualitySystem {
 constructor(events){this.events=events;this.sources=new Map();this.zones=new Map()}
 addSource(v){if(!v?.id||this.sources.has(v.id))return false;this.sources.set(v.id,{id:v.id,zone:v.zone??"central",emission:Math.max(0,Number(v.emission)||0),active:v.active!==false});return true}
 setSource(id,active){const s=this.sources.get(id);if(!s)return false;s.active=!!active;return {...s}}
 measure(zone,weather={}){const emissions=[...this.sources.values()].filter(s=>s.zone===zone&&s.active).reduce((n,s)=>n+s.emission,0);const dispersion=Math.max(0.35,1+(Number(weather.wind)||0)/30);const aqi=Math.max(0,Math.min(500,Math.round(18+emissions/dispersion)));const category=aqi<=50?"good":aqi<=100?"moderate":aqi<=150?"sensitive":aqi<=200?"unhealthy":aqi<=300?"very-unhealthy":"hazardous";const result={zone,aqi,category,emissions};this.zones.set(zone,result);return {...result}}
 all(){return [...this.zones.values()].map(v=>({...v}))}
 snapshot(){return {sources:[...this.sources.values()].map(v=>({...v})),zones:this.all()}}
 restore(d={}){this.sources.clear();this.zones.clear();for(const v of d.sources??[])this.addSource(v);for(const v of d.zones??[])this.zones.set(v.zone,{...v})}
}
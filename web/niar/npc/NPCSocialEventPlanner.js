// Plans lightweight social events with invited participants.
const clamp=v=>Math.max(0,Math.min(100,Number(v)||0));
export class NPCSocialEventPlanner {
 constructor(deps={}){this.rows=new Map();this.items=[];this.seq=0;this.clock=deps.clock??null;this.events=deps.events??null;Object.assign(this,deps)}
  plan(data={}){const item={id:'social-event-'+(++this.seq),title:String(data.title??'Community gathering').slice(0,100),hostId:data.hostId??null,participants:[...new Set(data.participants??[])].slice(0,50),minute:Number(data.minute)||0,status:'planned'};this.items.push(item);return {...item,participants:[...item.participants]}}
 cancel(id){const x=this.items.find(v=>v.id===id);if(!x)return false;x.status='cancelled';return true}
 get(id){const v=this.rows.get(id);return Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v??null}
 snapshot(){return {rows:[...this.rows].map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]),items:this.items.map(x=>({...x})),seq:this.seq}}
 restore(s={}){const rows=Array.isArray(s)?s:(s.rows??[]);this.rows=new Map(rows.map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]));this.items=(s.items??[]).map(x=>({...x}));this.seq=s.seq??0}
}

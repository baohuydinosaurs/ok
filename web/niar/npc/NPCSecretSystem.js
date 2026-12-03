// Stores private facts with owner and access permissions.
const clamp=v=>Math.max(0,Math.min(100,Number(v)||0));
export class NPCSecretSystem {
 constructor(deps={}){this.rows=new Map();this.items=[];this.seq=0;this.clock=deps.clock??null;this.events=deps.events??null;Object.assign(this,deps)}
  add(ownerId,secret={}){const item={id:'secret-'+(++this.seq),ownerId,text:String(secret.text??'').slice(0,240),visibility:secret.visibility??'private',knownBy:[ownerId],minute:Number(secret.minute)||0};this.items.push(item);return {...item,knownBy:[...item.knownBy]}}
 reveal(secretId,npcId){const s=this.items.find(x=>x.id===secretId);if(!s)return false;if(!s.knownBy.includes(npcId))s.knownBy.push(npcId);return true}
 get(id){const v=this.rows.get(id);return Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v??null}
 snapshot(){return {rows:[...this.rows].map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]),items:this.items.map(x=>({...x})),seq:this.seq}}
 restore(s={}){const rows=Array.isArray(s)?s:(s.rows??[]);this.rows=new Map(rows.map(([k,v])=>[k,Array.isArray(v)?v.map(x=>({...x})):v&&typeof v==='object'?{...v}:v]));this.items=(s.items??[]).map(x=>({...x}));this.seq=s.seq??0}
}

const keys=["food","music","activity","socialStyle","homeStyle"];
export class NPCPreferenceSystem {
 constructor(){this.data=new Map()}
 ensure(id,seed=0){if(!this.data.has(id)){let x=([...id].reduce((a,c)=>a+c.charCodeAt(0),seed)+1)>>>0;const pick=a=>{x=(x*1103515245+12345)>>>0;return a[x%a.length]};this.data.set(id,{food:pick(["món Việt","món chay","đồ nướng","món nước"]),music:pick(["pop","indie","jazz","nhạc không lời"]),activity:pick(["đọc sách","thể thao","làm vườn","vẽ"]),socialStyle:pick(["hướng ngoại","cân bằng","hướng nội"]),homeStyle:pick(["tối giản","ấm cúng","hiện đại","thiên nhiên"])})}return this.get(id)}
 get(id){const p=this.data.get(id);return p?{...p}:null}
 set(id,v={}){const p={...(this.data.get(id)??this.ensure(id)),...v};for(const k of Object.keys(v))if(!keys.includes(k))delete p[k];this.data.set(id,p);return this.get(id)}
 snapshot(){return [...this.data.entries()].map(([id,p])=>[id,{...p}])}
 restore(rows=[]){this.data=new Map(rows)}
}
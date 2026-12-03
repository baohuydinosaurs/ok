export class WorldStreamingSystem {
 constructor(grid){this.grid=grid;this.loaded=new Set();this.radius=8}
 update(center){const next=new Set();const cx=Math.floor(center.x),cy=Math.floor(center.y);for(let y=cy-this.radius;y<=cy+this.radius;y++)for(let x=cx-this.radius;x<=cx+this.radius;x++)if(this.grid.get(x,y))next.add(x+","+y);const loaded=[...next].filter(k=>!this.loaded.has(k)),unloaded=[...this.loaded].filter(k=>!next.has(k));this.loaded=next;return {loaded,unloaded,count:next.size}}
 snapshot(){return [...this.loaded]}
 restore(keys=[]){this.loaded=new Set(keys)}
}
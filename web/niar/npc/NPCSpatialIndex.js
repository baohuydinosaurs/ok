export class NPCSpatialIndex {
 constructor(cellSize=4){this.cellSize=cellSize;this.cells=new Map();this.positions=new Map()}
 key(x,y){return Math.floor(x/this.cellSize)+","+Math.floor(y/this.cellSize)}
 rebuild(npcs=[]){this.cells.clear();this.positions.clear();for(const n of npcs){const p=n.position??{x:0,y:0},v={x:Number(p.x)||0,y:Number(p.y)||0};this.positions.set(n.id,v);const k=this.key(v.x,v.y);if(!this.cells.has(k))this.cells.set(k,[]);this.cells.get(k).push(n.id)}}
 nearby(x,y,radius=4){const out=[],minX=Math.floor((x-radius)/this.cellSize),maxX=Math.floor((x+radius)/this.cellSize),minY=Math.floor((y-radius)/this.cellSize),maxY=Math.floor((y+radius)/this.cellSize);for(let cy=minY;cy<=maxY;cy++)for(let cx=minX;cx<=maxX;cx++)for(const id of this.cells.get(cx+","+cy)??[]){const p=this.positions.get(id);if(Math.hypot(p.x-x,p.y-y)<=radius)out.push({id,position:{...p},distance:Math.hypot(p.x-x,p.y-y)})}return out.sort((a,b)=>a.distance-b.distance)}
 position(id){const p=this.positions.get(id);return p?{...p}:null}
}
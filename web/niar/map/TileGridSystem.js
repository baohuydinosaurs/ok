export class TileGridSystem {
 constructor(){this.tiles=new Map()}
 key(x,y){return x+","+y}
 set(x,y,data={}){if(!Number.isInteger(x)||!Number.isInteger(y))return false;const t={x,y,terrain:data.terrain??"grass",zoneId:data.zoneId??null,walkable:data.walkable!==false,water:!!data.water};this.tiles.set(this.key(x,y),t);return {...t}}
 get(x,y){const t=this.tiles.get(this.key(x,y));return t?{...t}:null}
 all(){return [...this.tiles.values()].map(t=>({...t}))}
 neighbors(x,y){return [[1,0],[-1,0],[0,1],[0,-1]].map(([dx,dy])=>this.get(x+dx,y+dy)).filter(Boolean)}
 generate(width,height,fn=()=>({terrain:"grass"})){for(let y=0;y<height;y++)for(let x=0;x<width;x++)this.set(x,y,fn(x,y)||{})}
 snapshot(){return this.all()}
 restore(rows=[]){this.tiles.clear();for(const t of rows)this.set(t.x,t.y,t)}
}
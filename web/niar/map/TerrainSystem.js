export class TerrainSystem {
 constructor(grid){this.grid=grid;this.types=new Set(["grass","road","water","sand","forest","concrete","park"])}
 paint(x,y,type){if(!this.types.has(type))return false;const t=this.grid.get(x,y);if(!t)return false;return this.grid.set(x,y,{...t,terrain:type,water:type==="water",walkable:!["water","forest"].includes(type)})}
 describe(x,y){const t=this.grid.get(x,y);return t?{terrain:t.terrain,walkable:t.walkable,water:t.water}:null}
}
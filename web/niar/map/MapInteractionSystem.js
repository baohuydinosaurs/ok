export class MapInteractionSystem {
 constructor(grid,objects,events){this.grid=grid;this.objects=objects;this.events=events;this.selected=null;this.mode="inspect"}
 setMode(mode){if(!["inspect","place","terrain"].includes(mode))return false;this.mode=mode;return mode}
 select(x,y){this.selected={x,y};const result={tile:this.grid.get(x,y),objects:this.objects.at(x,y)};this.events?.emit("map:tile-selected",{x,y,...result});return result}
 getSelection(){return this.selected?{...this.selected}:null}
}
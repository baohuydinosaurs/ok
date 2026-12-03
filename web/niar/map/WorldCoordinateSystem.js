export class WorldCoordinateSystem {
 constructor(tileSize=32){this.tileSize=Math.max(1,Number(tileSize)||32)}
 toWorld(screen,camera={x:0,y:0,zoom:1}){const z=Math.max(.1,Number(camera.zoom)||1);return {x:(screen.x-camera.x)/z,y:(screen.y-camera.y)/z}}
 toScreen(world,camera={x:0,y:0,zoom:1}){const z=Math.max(.1,Number(camera.zoom)||1);return {x:world.x*z+camera.x,y:world.y*z+camera.y}}
 worldToTile(p){return {x:Math.floor(p.x/this.tileSize),y:Math.floor(p.y/this.tileSize)}}
 tileToWorld(p){return {x:p.x*this.tileSize,y:p.y*this.tileSize}}
 distance(a,b){return Math.hypot(a.x-b.x,a.y-b.y)}
}
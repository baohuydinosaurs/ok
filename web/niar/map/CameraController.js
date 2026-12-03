export class CameraController {
 constructor(){this.state={x:0,y:0,zoom:1};this.minZoom:.25;this.maxZoom=2.5}
 pan(dx,dy){this.state.x+=Number(dx)||0;this.state.y+=Number(dy)||0;return this.get()}
 zoomAt(factor,point={x:0,y:0}){const old=this.state.zoom,next=Math.max(.35,Math.min(2.5,old*(Number(factor)||1)));const k=next/old;this.state.x=point.x-(point.x-this.state.x)*k;this.state.y=point.y-(point.y-this.state.y)*k;this.state.zoom=next;return this.get()}
 center(x,y){this.state.x=x;this.state.y=y;return this.get()}
 get(){return {...this.state}}
 snapshot(){return this.get()}
 restore(v={}){this.state={x:Number(v.x)||0,y:Number(v.y)||0,zoom:Math.max(.35,Math.min(2.5,Number(v.zoom)||1))}}
}
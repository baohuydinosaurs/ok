export class FurniturePlacementSystem {
 constructor(){this.items=new Map()}
 place(v){if(!v?.id||this.items.has(v.id)||!v.roomId||!v.type)return false;const x=Number(v.x)||0,y=Number(v.y)||0;if(Math.abs(x)>100||Math.abs(y)>100)return false;this.items.set(v.id,{id:v.id,roomId:v.roomId,type:v.type,name:v.name??v.type,x,y,rotation:Number(v.rotation)||0});return this.get(v.id)}
 get(id){const v=this.items.get(id);return v?{...v}:null}
 inRoom(roomId){return [...this.items.values()].filter(v=>v.roomId===roomId).map(v=>({...v}))}
 remove(id){return this.items.delete(id)}
 snapshot(){return [...this.items.values()].map(v=>({...v}))}
 restore(rows=[]){this.items.clear();for(const v of rows)this.place(v)}
}
export class ObjectInteractionSystem {
 constructor(furniture,events){this.furniture=furniture;this.events=events}
 find(roomId,kind=null){return this.furniture.inRoom(roomId).filter(o=>!kind||o.type===kind)}
 interact(roomId,objectId,actorId){const item=this.furniture.get(objectId);if(!item||item.roomId!==roomId)return false;const result={roomId,objectId,actorId,type:item.type,name:item.name};this.events?.emit("object:interacted",result);return result}
}
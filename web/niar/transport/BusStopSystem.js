export class BusStopSystem{
 constructor(network,events){this.network=network;this.events=events}
 nearest(x,y){return this.network.stops().map(s=>({...s,distance:Math.hypot((s.x??0)-x,(s.y??0)-y)})).sort((a,b)=>a.distance-b.distance)[0]??null}
 board(npcId,stopId,routeId){const stop=this.network.stop(stopId),route=this.network.route(routeId);if(!stop||!route||!route.stops.includes(stopId))return false;this.events.emit("transport:boarded-stop",{npcId,stopId,routeId});return true}
}
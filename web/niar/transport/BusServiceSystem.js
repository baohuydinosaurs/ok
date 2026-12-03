export class BusServiceSystem{
 #buses=new Map();
 constructor(network,vehicles,events){this.network=network;this.vehicles=vehicles;this.events=events}
 dispatch(routeId,vehicleId){const route=this.network.route(routeId),vehicle=this.vehicles.get(vehicleId);if(!route||!vehicle||vehicle.type!=="bus"||vehicle.status!=="available")return false;const trip={id:"trip-"+routeId+"-"+vehicleId,routeId,vehicleId,index:0,status:"running"};this.#buses.set(trip.id,trip);this.vehicles.update(vehicleId,{status:"in-service"});this.events.emit("transport:bus-dispatched",{...trip});return trip.id}
 advance(){for(const trip of this.#buses.values()){if(trip.status!=="running")continue;const route=this.network.route(trip.routeId);if(!route)continue;trip.index++;const stopId=route.stops[Math.min(trip.index,route.stops.length-1)];this.events.emit("transport:bus-stop",{tripId:trip.id,stopId});if(trip.index>=route.stops.length-1){trip.status="completed";this.vehicles.update(trip.vehicleId,{status:"available"});this.events.emit("transport:bus-completed",{tripId:trip.id})}}}
 all(){return [...this.#buses.values()].map(x=>({...x}))}
 snapshot(){return this.all()}
 restore(items=[]){this.#buses.clear();for(const x of items)this.#buses.set(x.id,{...x})}
}
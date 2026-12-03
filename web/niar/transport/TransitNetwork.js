export class TransitNetwork{
 #stops=new Map();#routes=new Map();
 addStop(stop){if(!stop?.id||this.#stops.has(stop.id))return false;this.#stops.set(stop.id,{...stop});return true}
 addRoute(route){if(!route?.id||this.#routes.has(route.id)||!Array.isArray(route.stops)||route.stops.length<2||route.stops.some(id=>!this.#stops.has(id)))return false;this.#routes.set(route.id,{...route,stops:[...route.stops]});return true}
 stop(id){const s=this.#stops.get(id);return s?{...s}:null}
 route(id){const r=this.#routes.get(id);return r?{...r,stops:[...r.stops]}:null}
 stops(){return [...this.#stops.values()].map(s=>({...s}))}
 routes(){return [...this.#routes.values()].map(r=>({...r,stops:[...r.stops]}))}
 routesBetween(a,b){return this.routes().filter(r=>r.stops.indexOf(a)>=0&&r.stops.indexOf(b)>r.stops.indexOf(a))}
 snapshot(){return {stops:this.stops(),routes:this.routes()}}
 restore(data={}){this.#stops.clear();this.#routes.clear();for(const s of data.stops??[])this.addStop(s);for(const r of data.routes??[])this.addRoute(r)}
}
export class WorldEcologyDirector {
 constructor({clock,weather,dayNight,plants,animals,seasons,water,air,noise,biomes,events}){Object.assign(this,{clock,weather,dayNight,plants,animals,seasons,water,air,noise,biomes,events});this.lastHour=-1}
 tick(){const absolute=(this.clock.day-1)*24+Math.floor(this.clock.minuteOfDay/60);this.dayNight.tick();this.seasons.tick();if(absolute===this.lastHour)return;this.lastHour=absolute;const w=this.weather.state;this.plants.tick(w);this.animals.tick();this.water.tick(w);for(const z of this.biomes.all()){this.air.measure(z.id,w);this.noise.measure(z.id)}this.events?.emit("environment:hourly-update",{day:this.clock.day,hour:Math.floor(this.clock.minuteOfDay/60)})}
 snapshot(){return {lastHour:this.lastHour}}
 restore(d={}){this.lastHour=d.lastHour??-1}
}
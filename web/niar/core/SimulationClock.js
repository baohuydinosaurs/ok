export class SimulationClock {
  constructor(){this.day=1;this.minuteOfDay=480;this.speed=1;this.paused=false;this.remainder=0}
  advance(seconds){if(this.paused||!this.speed)return 0;this.remainder+=Math.max(0,Math.min(5,Number(seconds)||0))*this.speed;const n=Math.floor(this.remainder);this.remainder-=n;const total=this.minuteOfDay+n;this.day+=Math.floor(total/1440);this.minuteOfDay=total%1440;return n}
  setSpeed(value){this.speed=Math.max(0,Math.min(120,Number(value)||0))}
  snapshot(){return {day:this.day,minuteOfDay:this.minuteOfDay,speed:this.speed,paused:this.paused,remainder:this.remainder}}
  restore(v={}){this.day=Math.max(1,Math.trunc(v.day||1));this.minuteOfDay=((Math.trunc(v.minuteOfDay??480)%1440)+1440)%1440;this.setSpeed(v.speed??1);this.paused=!!v.paused;this.remainder=Math.max(0,Math.min(.999,Number(v.remainder)||0))}
  get label(){return `NGÀY ${this.day} · ${String(this.minuteOfDay/60|0).padStart(2,"0")}:${String(this.minuteOfDay%60).padStart(2,"0")}`}
}
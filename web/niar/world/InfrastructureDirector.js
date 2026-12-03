export class InfrastructureDirector {
  constructor({clock,roads,signals,bridges,power,water,drainage,waste,events}){Object.assign(this,{clock,roads,signals,bridges,power,water,drainage,waste,events});this.lastMinute=-1;this.lastUtilityReport=null;}
  tick(){const absolute=(this.clock.day-1)*1440+this.clock.minuteOfDay;if(absolute===this.lastMinute)return;if(this.lastMinute<0){this.lastMinute=absolute;return;}const delta=Math.max(1,absolute-this.lastMinute);this.lastMinute=absolute;this.signals.tick(delta*60);this.drainage.tick(delta);if(absolute%60===0){this.lastUtilityReport={power:this.power.allocate(),water:this.water.distribute()};this.events.emit("infrastructure:utilities-updated",this.lastUtilityReport);}}
  snapshot(){return {lastMinute:this.lastMinute,lastUtilityReport:this.lastUtilityReport};}
  restore(d={}){this.lastMinute=d.lastMinute??-1;this.lastUtilityReport=d.lastUtilityReport??null;}
}
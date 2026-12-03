export class SeasonSystem {
 constructor(clock,events){this.clock=clock;this.events=events;this.lastSeason=""}
 getState(){const day=((this.clock.day-1)%360)+1;const index=Math.floor((day-1)/90);return {dayOfYear:day,season:["spring","summer","autumn","winter"][index],dayInSeason:((day-1)%90)+1}}
 tick(){const s=this.getState();if(s.season!==this.lastSeason){this.lastSeason=s.season;this.events?.emit("environment:season-changed",s)}return s}
 snapshot(){return {lastSeason:this.lastSeason}}
 restore(d={}){this.lastSeason=d.lastSeason??""}
}
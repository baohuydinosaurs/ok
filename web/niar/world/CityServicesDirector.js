export class CityServicesDirector {
 constructor({clock,education,emergency,events}){Object.assign(this,{clock,education,emergency,events});this.lastDay=clock.day;}
 tick(){if(this.clock.day>this.lastDay){const days=this.clock.day-this.lastDay;this.lastDay=this.clock.day;this.education.advance(days);this.events.emit("city-services:day-advanced",{day:this.clock.day,days});}}
 snapshot(){return {lastDay:this.lastDay};}
 restore(d={}){this.lastDay=d.lastDay??this.clock.day;}
}
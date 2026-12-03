export class DayNightSystem {
 constructor(clock,events){this.clock=clock;this.events=events;this.lastPhase=""}
 getState(){const m=this.clock.minuteOfDay,angle=(m/1440)*360;const phase=m<300?"night":m<390?"dawn":m<1050?"day":m<1140?"dusk":"night";return {minute:m,phase,sunAngle:angle,light:Math.max(0,Math.sin((m-360)/1440*Math.PI*2)),isDark:phase==="night"}}
 tick(){const s=this.getState();if(s.phase!==this.lastPhase){this.lastPhase=s.phase;this.events?.emit("environment:day-phase",{...s})}return s}
 snapshot(){return {lastPhase:this.lastPhase}}
 restore(d={}){this.lastPhase=d.lastPhase??""}
}
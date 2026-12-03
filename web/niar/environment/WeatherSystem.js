export class WeatherSystem {
 constructor(events){this.events=events;this.state={type:"clear",temperature:27,humidity:65,wind:8,rainfall:0,cloud:15};this.forecast=[]}
 set(v={}){const types=["clear","cloudy","rain","storm","fog","heatwave"];if(!types.includes(v.type??this.state.type))return false;this.state={type:v.type??this.state.type,temperature:Math.max(-10,Math.min(55,Number(v.temperature??this.state.temperature))),humidity:Math.max(0,Math.min(100,Number(v.humidity??this.state.humidity))),wind:Math.max(0,Number(v.wind??this.state.wind)),rainfall:Math.max(0,Number(v.rainfall??this.state.rainfall)),cloud:Math.max(0,Math.min(100,Number(v.cloud??this.state.cloud)))};this.events?.emit("environment:weather-changed",this.snapshot());return this.snapshot()}
 snapshot(){return {state:{...this.state},forecast:this.forecast.map(x=>({...x}))}}
 restore(d={}){this.state={...this.state,...(d.state??{})};this.forecast=(d.forecast??[]).map(x=>({...x}))}
}
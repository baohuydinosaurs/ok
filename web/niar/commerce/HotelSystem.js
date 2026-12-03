export class HotelSystem {
  constructor(events,businesses){this.events=events;this.businesses=businesses;this.rooms=new Map();this.bookings=new Map()}
  addRoom(v){const b=this.businesses.get(v?.businessId);if(!b||b.type!=="hotel"||!v.id||this.rooms.has(v.id)||!(Number(v.rate)>=0))return false;this.rooms.set(v.id,{id:v.id,businessId:v.businessId,name:v.name??v.id,rate:Number(v.rate),status:"available"});return true}
  book(v){const r=this.rooms.get(v?.roomId);if(!r||r.status!=="available"||!v.id||this.bookings.has(v.id)||!v.guestId)return null;const b={id:v.id,roomId:r.id,guestId:v.guestId,nights:Math.max(1,Math.trunc(v.nights||1)),status:"reserved",total:r.rate*Math.max(1,Math.trunc(v.nights||1))};this.bookings.set(b.id,b);r.status="reserved";this.events?.emit("commerce:hotel-booked",{...b});return {...b}}
  checkIn(id){const b=this.bookings.get(id),r=b&&this.rooms.get(b.roomId);if(!b||!r||b.status!=="reserved")return false;b.status="checked-in";r.status="occupied";return {...b}}
  checkOut(id){const b=this.bookings.get(id),r=b&&this.rooms.get(b.roomId);if(!b||!r||b.status!=="checked-in")return false;b.status="completed";r.status="available";return {...b}}
  roomList(){return [...this.rooms.values()].map(v=>({...v}))}
  all(){return [...this.bookings.values()].map(v=>({...v}))}
  snapshot(){return {rooms:this.roomList(),bookings:this.all()}}
  restore(d={}){this.rooms.clear();this.bookings.clear();for(const v of d.rooms??[])this.rooms.set(v.id,{...v});for(const v of d.bookings??[])this.bookings.set(v.id,{...v})}
}
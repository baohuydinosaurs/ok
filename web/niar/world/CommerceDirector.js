export class CommerceDirector {
  constructor({clock,businesses,restaurants,hotels,contracts,events}){this.clock=clock;this.businesses=businesses;this.restaurants=restaurants;this.hotels=hotels;this.contracts=contracts;this.events=events;this.lastDay=clock.day}
  tick(){if(this.clock.day===this.lastDay)return;this.lastDay=this.clock.day;for(const b of this.businesses.all())if(b.status==="open"&&b.type!=="hotel")this.events?.emit("commerce:business-day",{businessId:b.id,day:this.lastDay});this.events?.emit("commerce:daily-summary",{day:this.lastDay,openBusinesses:this.businesses.all().filter(b=>b.status==="open").length,pendingOrders:this.restaurants.all().filter(o=>["received","preparing","ready"].includes(o.status)).length,occupiedRooms:this.hotels.roomList().filter(r=>r.status==="occupied").length})}
  snapshot(){return {lastDay:this.lastDay}}
  restore(d={}){this.lastDay=d.lastDay??this.clock.day}
}
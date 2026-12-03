export class PublicFacilityRegistry {
 constructor(){this.facilities=new Map();this.bookings=[];}
 add({id,name,type,capacity=1,open=true,location="Trung tâm"}){if(!id||this.facilities.has(id)||capacity<1)return false;this.facilities.set(id,{id,name,type,capacity,open,location,occupied:0});return true;}
 get(id){return this.facilities.get(id)??null;}
 all(){return [...this.facilities.values()];}
 book(id,personId,purpose="visit"){const f=this.get(id);if(!f||!f.open||f.occupied>=f.capacity)return null;f.occupied++;const b={id:"booking-"+(this.bookings.length+1),facilityId:id,personId,purpose,status:"active"};this.bookings.push(b);return {...b};}
 release(bookingId){const b=this.bookings.find(x=>x.id===bookingId&&x.status==="active");if(!b)return false;b.status="completed";const f=this.get(b.facilityId);if(f)f.occupied=Math.max(0,f.occupied-1);return true;}
 setOpen(id,open){const f=this.get(id);if(!f)return false;f.open=!!open;return true;}
 snapshot(){return {facilities:this.all().map(f=>({...f})),bookings:this.bookings.map(b=>({...b}))};}
 restore(d={}){this.facilities=new Map((d.facilities??[]).map(f=>[f.id,{...f}]));this.bookings=(d.bookings??[]).map(b=>({...b}));}
}
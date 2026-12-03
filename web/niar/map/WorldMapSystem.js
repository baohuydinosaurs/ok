export class WorldMapSystem {
 constructor({grid,terrain,objects,events}){Object.assign(this,{grid,terrain,objects,events})}
 generateDemo(){
  const width=24,height=16;
  this.grid.generate(width,height,(x,y)=>{
   let terrain="grass",zoneId="zone-campus";
   if(y===15)terrain="road";
   if(x>=3&&x<=20&&y>=2&&y<=13)terrain="concrete";
   if((x===4||x===19)&&y>=3&&y<=12)terrain="park";
   if(x>=10&&x<=13&&y>=1&&y<=2)terrain="road";
   if(x>=8&&x<=15&&y>=7&&y<=9)terrain="sand";
   return {terrain,walkable:true,zoneId};
  });
  const place=(id,type,name,x,y,blocking=true)=>this.objects.place({id,type,name,x,y,blocking});
  // Rear semicircular employee / headquarters zone.
  place("campus-housing-left","building","Nhà ở nhân viên cấp thấp & trung",6,5);
  place("campus-hq","building","Trụ sở chính NIAR MINE · Landmark 81",12,4);
  place("campus-canteen-right","building","Nhà ăn nhân viên cấp cao",17,5);
  // Central fountain is the campus focal point.
  place("campus-fountain","fountain","ĐÀI PHUN NƯỚC TRUNG TÂM",12,8,false);
  // All front-facing commercial buildings face inward toward the fountain.
  place("campus-hotel","building","NIAR MINE GRAND HOTEL · MẶT TIỀN ↘",7,10);
  place("campus-cafe","building","QUÁN CAFE · cạnh khách sạn",5,11);
  place("campus-mall","building","TRUNG TÂM THƯƠNG MẠI · MẶT TIỀN ↙",17,10);
  place("campus-restaurant","building","NHÀ HÀNG · cạnh TTTM",19,11);
  // Rear underground garage access and front main gate.
  place("campus-garage-ramp","tunnel","Lối hầm lên bãi xe",12,1,false);
  place("campus-main-gate","gate","CỔNG CHÍNH NIAR MINE",12,14,false);
  // Continuous security fence around the campus, leaving only the main gate opening.
  for(let x=2;x<=21;x++){
   place("campus-fence-n-"+x,"fence-h","Hàng rào ranh giới",x,1,false);
   if(x!==11&&x!==12)place("campus-fence-s-"+x,"fence-h","Hàng rào ranh giới",x,14,false);
  }
  for(let y=2;y<=13;y++){
   place("campus-fence-w-"+y,"fence-v","Hàng rào ranh giới",2,y,false);
   place("campus-fence-e-"+y,"fence-v","Hàng rào ranh giới",21,y,false);
  }
  this.events?.emit("map:generated",{width,height,campus:"NIAR MINE",perimeterFence:true});
  return {width,height};
 }
}
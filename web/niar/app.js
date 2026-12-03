import {WorldRuntime} from "./world/WorldRuntime.js";
const world=new WorldRuntime();
const $=s=>document.querySelector(s);
const roster=[
{id:"npc-linh",kind:"npc",name:"Linh",age:29,job:"Nhân viên văn phòng",activity:"working",position:{x:0,y:0},needs:{hunger:78,thirst:65,energy:82,social:55,hygiene:91}},
{id:"npc-minh",kind:"npc",name:"Minh",age:34,job:"Quản lý vận hành",activity:"working",position:{x:5,y:2},needs:{hunger:58,thirst:72,energy:64,social:82,hygiene:88}},
{id:"npc-an",kind:"npc",name:"An",age:27,job:"Thiết kế tự do",activity:"personal",position:{x:9,y:1},needs:{hunger:88,thirst:45,energy:49,social:36,hygiene:76}}
];
if(!world.load()){
 roster.forEach(n=>{world.entities.add(n);world.initializeResident(n)});
 world.skills.set("npc-linh",{communication:42,technical:28,creativity:24,leadership:18,service:30});world.employment.hire("npc-linh","office-clerk");world.entities.update("npc-linh",{job:world.employment.get("npc-linh").title});
 world.skills.set("npc-minh",{communication:48,technical:30,creativity:22,leadership:72,service:26});world.employment.hire("npc-minh","operations-manager");world.entities.update("npc-minh",{job:world.employment.get("npc-minh").title});
 world.skills.set("npc-an",{communication:35,technical:32,creativity:66,leadership:20,service:28});world.employment.hire("npc-an","designer");world.entities.update("npc-an",{job:world.employment.get("npc-an").title});
 world.housing.assign("home-a","npc-linh");world.housing.assign("home-a","npc-minh");world.housing.assign("home-b","npc-an");
 world.households.create({id:"household-linh-minh",name:"Gia đình căn hộ A",homeId:"home-a",leaderId:"npc-linh"});world.households.addMember("household-linh-minh","npc-minh");
 world.chores.schedule({id:"chore-clean-a",homeId:"home-a",npcId:"npc-linh",task:"clean",minute:600});
 world.chores.schedule({id:"chore-cook-b",homeId:"home-b",npcId:"npc-an",task:"cook",minute:690});
 world.schedule.update(world.clock.minuteOfDay);
}
const labels={hunger:"Đói",thirst:"Khát",energy:"Năng lượng",social:"Xã hội",hygiene:"Vệ sinh"};
const activity={sleeping:"Đang ngủ",preparing:"Chuẩn bị ngày mới",working:"Đang làm việc",eating:"Đang ăn",commuting:"Đang di chuyển",socializing:"Đang giao lưu",relaxing:"Đang thư giãn",personal:"Sinh hoạt cá nhân"};
let selectedMapPath=[];
function drawWorldMap(){
 const canvas=$("#world-map");if(!canvas)return;const ctx=canvas.getContext("2d"),w=canvas.width,h=canvas.height;ctx.clearRect(0,0,w,h);ctx.fillStyle="#101923";ctx.fillRect(0,0,w,h);
 const cam=world.camera.get(),cell=28*cam.zoom,ox=cam.x,oy=cam.y;
 const colors={grass:"#476b4d",road:"#65717b",water:"#28617c",sand:"#b79c66",forest:"#28583f",concrete:"#78818a",park:"#56835c"};
 for(const tile of world.tileGrid.all()){const x=ox+tile.x*cell,y=oy+tile.y*cell;if(x+cell<0||y+cell<0||x>w||y>h)continue;ctx.fillStyle=colors[tile.terrain]||"#476b4d";ctx.fillRect(x,y,cell-1,cell-1)}
 for(const obj of world.mapObjects.all()){const x=ox+(obj.x+.5)*cell,y=oy+(obj.y+.5)*cell;ctx.fillStyle=obj.type==="building"?"#e0b76c":"#a7d18a";ctx.beginPath();ctx.arc(x,y,Math.max(4,cell*.28),0,Math.PI*2);ctx.fill();ctx.fillStyle="#f3f5f7";ctx.font="11px sans-serif";ctx.fillText(obj.name,x+cell*.3,y-4)}
 for(const npc of world.entities.all().filter(n=>n.kind==="npc")){const p=npc.position??{x:0,y:0},x=ox+(p.x+.5)*cell,y=oy+(p.y+.5)*cell;const anim=world.simulation.animation.get(npc.id);ctx.fillStyle=anim.state==="walking"?"#8ee8e0":"#f0d66c";ctx.beginPath();ctx.arc(x,y,Math.max(4,cell*(anim.state==="walking"?.22:.19)),0,Math.PI*2);ctx.fill();ctx.fillStyle="#fff";ctx.font="bold 11px sans-serif";ctx.fillText(npc.name,x+7,y-7)}
 if(selectedMapPath.length){ctx.strokeStyle="#ffe18a";ctx.lineWidth=3;ctx.beginPath();selectedMapPath.forEach((p,i)=>{const x=ox+(p.x+.5)*cell,y=oy+(p.y+.5)*cell;if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y)});ctx.stroke()}
 const selected=world.mapInteraction.getSelection();if(selected){ctx.strokeStyle="#fff";ctx.lineWidth=2;ctx.strokeRect(ox+selected.x*cell,oy+selected.y*cell,cell,cell)}
 const moving=world.entities.all().filter(n=>n.kind==="npc"&&world.simulation.navigation.get(n.id)?.status==="moving").length;$("#map-status").textContent="24 × 16 ô · "+world.mapObjects.all().length+" vật thể · "+world.tileGrid.all().filter(t=>t.terrain==="road").length+" ô đường · "+moving+" NPC đang đi · "+world.streaming.loaded.size+" ô đang tải"+(selected?" · Đang chọn ô "+selected.x+","+selected.y:"");
}
function render(){
 $("#clock").textContent=world.clock.label;
 $("#population").textContent=world.entities.all().filter(n=>n.kind==="npc").length;
 const goal=world.community.get("campus-welcome");if(goal){$("#community-progress").textContent=goal.progress+" / "+goal.target;$("#community-fill").style.width=(goal.progress/goal.target*100)+"%";$("#community-status").textContent=goal.status==="completed"?"Đã hoàn thành":"Đang diễn ra";}
 const jobs=world.employment.all();const trainees=world.training.all().filter(t=>t.status==="active").length;$("#career-overview").textContent=jobs.length+" cư dân đang có hợp đồng · "+trainees+" khóa đào tạo đang diễn ra · "+world.payroll.ledger().length+" lượt trả lương đã ghi nhận";
 const vehicles=world.vehicles.all();const activeRides=world.taxis.all().filter(t=>t.status==="assigned").length;const lots=world.parking.lots();$("#transport-overview").textContent=world.transit.stops().length+" trạm · "+world.transit.routes().length+" tuyến xe buýt · "+vehicles.filter(v=>v.type==="taxi").length+" taxi · "+activeRides+" chuyến taxi đang chạy · Bãi xe "+(lots[0]?.occupied??0)+"/"+(lots[0]?.capacity??0)+" chỗ";
 const homes=world.housing.all();$("#housing-summary").textContent=homes.map(h=>h.name+": "+h.residents.length+"/"+h.capacity+" cư dân").join(" · ");$("#market-summary").textContent="Chợ: "+world.market.all().map(g=>g.name+" "+g.price+" xu").join(" · ");
 const power=world.power.allocate(),water=world.water.distribute(),drains=world.drainage.all(),bins=world.waste.all();
 const signal=world.signals.all()[0],floods=drains.filter(z=>z.floodRisk!=="normal").length,roadClosures=world.roads.all().filter(r=>r.status!=="open").length;
 $("#infrastructure-overview").textContent=world.roads.all().length+" đoạn đường · "+world.pedestrians.all().length+" lối đi bộ · Đèn: "+(signal?.current??"chưa có")+" · Điện "+Math.round(power.supplied)+"/"+Math.round(power.demand)+" · Nước "+Math.round(water.delivered)+"/"+Math.round(water.demand)+" · "+floods+" vùng ngập/rủi ro · "+roadClosures+" đường đóng";
 $("#waste-overview").textContent="Rác tồn: "+bins.reduce((n,b)=>n+b.fill,0)+"/"+bins.reduce((n,b)=>n+b.capacity,0)+" đơn vị · "+world.structures.all().length+" cầu/hầm";
 const serviceCases=world.healthcare.all(),incidents=world.emergency.all(),requests=world.civicRequests.all(),permits=world.permits.all(),courses=world.education.all();
 $("#services-overview").textContent=world.facilities.all().length+" cơ sở công cộng · "+serviceCases.filter(x=>x.status==="waiting").length+" ca y tế chờ · "+incidents.filter(x=>x.status!=="resolved").length+" sự cố chưa xử lý · "+requests.filter(x=>x.status!=="resolved").length+" phản ánh đang mở · "+permits.filter(x=>x.status==="pending").length+" hồ sơ chờ · "+courses.filter(x=>x.status==="active").length+" lượt học đang diễn ra";
 $("#services-directory").textContent=world.serviceDirectory.all().map(x=>x.name).join(" · ");
 const businesses=world.businesses.all(),orders=world.restaurants.all(),rooms=world.hotels.roomList(),stock=world.inventory.all();
 $("#commerce-overview").textContent=businesses.length+" doanh nghiệp · "+businesses.filter(b=>b.status==="open").length+" đang mở · "+world.stores.history().length+" lượt bán · "+orders.filter(o=>!["served","cancelled"].includes(o.status)).length+" đơn nhà hàng đang xử lý · "+rooms.filter(r=>r.status==="occupied").length+"/"+rooms.length+" phòng đang có khách";
 $("#commerce-stock").textContent="Kho: "+stock.map(x=>x.name+" "+x.quantity+" "+x.unit).join(" · ")+" · "+world.supplyChain.all().filter(x=>x.status==="ordered").length+" đơn cung ứng chờ giao · "+world.manufacturing.all().filter(x=>x.status==="in-progress").length+" lệnh sản xuất";
 const climate=world.weather.state,light=world.dayNight.getState(),season=world.seasons.getState(),ecoPlants=world.plants.all(),ecoAnimals=world.animals.all(),waterways=world.waterBodies.all(),air=world.airQuality.all(),noise=world.noise.all();
 $("#environment-overview").textContent="Thời tiết "+climate.type+" · "+climate.temperature+"°C · "+light.phase+" · Mùa "+season.season+" · Cây xanh "+ecoPlants.length+" · Quần thể động vật "+ecoAnimals.reduce((n,x)=>n+x.population,0);
 $("#environment-quality").textContent="Nguồn nước: "+waterways.map(x=>x.name+" "+x.quality+"/100").join(" · ")+" · Không khí AQI "+(air[0]?.aqi??"chưa đo")+" · Tiếng ồn "+(noise[0]?.decibels??"chưa đo")+" dB · Sinh cảnh "+world.biomes.all().length;
 const buildings=world.buildings.all(),projects=world.construction.all(),zones=world.zoning.all(),roomsInterior=world.interiors.all(),furniture=world.furniture.snapshot();
 $("#building-overview").textContent=buildings.length+" công trình · "+buildings.filter(b=>b.status==="operational").length+" đang hoạt động · "+projects.filter(p=>p.status==="under-construction").length+" dự án đang xây · "+zones.length+" khu quy hoạch";
 $("#building-details").textContent=buildings.map(b=>b.name+" · "+b.levels+" tầng · "+b.condition+"/100").join(" | ")+" · "+roomsInterior.length+" phòng nội thất · "+furniture.length+" món đồ";





 $("#speed").value=String(world.clock.speed);
 drawWorldMap();
 const host=$("#people");host.replaceChildren();
 for(const npc of world.entities.all().filter(n=>n.kind==="npc")){
  const card=document.createElement("article");card.className="person";
  const head=document.createElement("div");head.className="person-head";
  const title=document.createElement("div");const name=document.createElement("h3");name.textContent=npc.name;const meta=document.createElement("p");meta.textContent=`${npc.age} tuổi · ${npc.job||"Chưa có công việc"}`;title.append(name,meta);
  const state=document.createElement("span");state.className="state";state.textContent=activity[npc.activity]||npc.activity;head.append(title,state);card.append(head);
  const home=world.housing.homeOf(npc.id);const living=document.createElement("p");living.className="living-summary";living.textContent=`Nhà: ${home?.name??"Chưa có"} · Ví: ${Math.floor(world.wallets.balance(npc.id))} xu`;card.append(living);
  const contract=world.employment.get(npc.id);const skills=world.skills.get(npc.id)??world.skills.ensure(npc.id);const career=document.createElement("p");career.className="career-summary";career.textContent=contract?`Công việc: ${contract.title} · ${contract.baseSalary} xu/ngày · ${contract.daysWorked} ngày làm`:`Nghề nghiệp: Chưa có việc · Kỹ năng giao tiếp ${Math.round(skills.communication)} / kỹ thuật ${Math.round(skills.technical)}`;card.append(career);
  for(const [key,label] of Object.entries(labels)){const line=document.createElement("div");line.className="need";const caption=document.createElement("div");caption.className="need-label";const t=document.createElement("span");t.textContent=label;const val=document.createElement("b");val.textContent=Math.round(npc.needs[key])+"%";caption.append(t,val);const track=document.createElement("div");track.className="track";const fill=document.createElement("i");fill.style.width=Math.max(0,Math.min(100,npc.needs[key]))+"%";track.append(fill);line.append(caption,track);card.append(line)}
  const actions=document.createElement("div");actions.className="actions";
  const act=document.createElement("button");act.textContent="Tự chăm sóc";act.addEventListener("click",()=>{const result=world.actForNPC(npc.id);$("#notice").textContent=npc.name+" chọn hành động: "+result;render()});
  const meet=document.createElement("button");meet.textContent="Gặp NPC";meet.className="quiet";meet.addEventListener("click",()=>{const result=world.meetNearest(npc.id);$("#notice").textContent=result?npc.name+" gặp "+result.other.name+". "+result.result.text:"Không có NPC nào ở gần.";render()});
  const talk=document.createElement("button");const active=world.conversations.activeFor(npc.id);talk.textContent=active?"Kết thúc trò chuyện":"Trò chuyện";talk.className="quiet";talk.addEventListener("click",()=>{if(active){world.conversations.end(npc.id);$("#notice").textContent="Cuộc trò chuyện đã kết thúc."}else{const nearby=world.perception.nearby(npc.id,12)[0]?.npc;const line=nearby?world.startConversation(npc.id,nearby.id):null;$("#notice").textContent=line?npc.name+" nói với "+nearby.name+": "+line.text:"Không có ai ở gần để trò chuyện."}render()});
  const shop=document.createElement("button");shop.textContent="Mua nước";shop.className="quiet";shop.addEventListener("click",()=>{const order=world.purchase(npc.id,"water",1);$("#notice").textContent=order?npc.name+" mua nước, còn "+Math.floor(world.wallets.balance(npc.id))+" xu.":"Không đủ tiền hoặc hết hàng.";render()});
  const appointment=document.createElement("button");appointment.textContent="Hẹn gặp";appointment.className="quiet";appointment.addEventListener("click",()=>{const ok=world.createAppointment(npc.id,"Gặp gỡ cư dân",world.clock.minuteOfDay+30);$("#notice").textContent=ok?"Đã thêm lịch hẹn sau 30 phút.":"Không thể tạo lịch hẹn.";render()});
  const careerAction=document.createElement("button");careerAction.className="quiet";
  if(contract){careerAction.textContent="Xét thăng chức";careerAction.addEventListener("click",()=>{const review=world.reviewPromotion(npc.id);const ok=review.eligible&&world.promoteResident(npc.id);$("#notice").textContent=ok?"Chúc mừng! "+npc.name+" đã được thăng chức.":review.reason;render()})}
  else{careerAction.textContent="Ứng tuyển việc";careerAction.addEventListener("click",()=>{const result=world.applyForBestJob(npc.id);$("#notice").textContent=result?npc.name+" được nhận làm "+result.title+".":"Chưa đủ kỹ năng hoặc vị trí đang kín.";render()})}
  const train=document.createElement("button");train.className="quiet";train.textContent="Đào tạo";train.addEventListener("click",()=>{$("#notice").textContent=world.trainResident(npc.id,"technical")?"Đã đăng ký khóa kỹ thuật 2 ngày.":"Không thể đăng ký khóa học.";render()});
  const commute=document.createElement("button");commute.className="quiet";commute.textContent=world.commute.get(npc.id)?.status==="planned"?"Đã lên lộ trình":"Đi làm";commute.addEventListener("click",()=>{const trip=world.commuteToWork(npc.id);$("#notice").textContent=trip?"Đã lên lộ trình "+trip.route.nodes.join(" → ")+" ("+trip.route.distance+" km giả lập).":"Cư dân chưa có hợp đồng công việc.";render()});
  const arrive=document.createElement("button");arrive.className="quiet";arrive.textContent="Đến nơi";arrive.addEventListener("click",()=>{$("#notice").textContent=world.arriveAtWork(npc.id)?"NPC đã đến nơi làm việc.":"Không có chuyến đi đang chờ.";render()});
  const taxi=document.createElement("button");taxi.className="quiet";taxi.textContent="Gọi taxi";taxi.addEventListener("click",()=>{const ride=world.callTaxi(npc.id);$("#notice").textContent=ride?"Đã điều "+world.vehicles.get(ride.vehicleId).name+" đón "+npc.name+".":"Hiện không có taxi trống.";render()});
  const chat=document.createElement("button");chat.textContent="Tạo kỷ niệm";chat.className="quiet";chat.addEventListener("click",()=>{world.memories.remember(npc.id,{tag:"player_interaction",summary:"Có một tương tác với người chơi.",minute:(world.clock.day-1)*1440+world.clock.minuteOfDay});$("#notice").textContent="Đã lưu một ký ức cho "+npc.name;render()});
  actions.append(act,meet,talk,shop,appointment,careerAction,train,commute,arrive,taxi,chat);card.append(actions);
  const circle=world.socialNetwork.circles(npc.id);const social=document.createElement("p");social.className="social-summary";social.textContent=`Quan hệ: ${circle.close.length} thân thiết · ${circle.known.length} quen biết`;card.append(social);host.append(card);
 }
}
$("#speed").addEventListener("change",e=>{world.clock.setSpeed(e.target.value);render()});
$("#pause").addEventListener("click",()=>{world.clock.setPaused(!world.clock.paused);$("#pause").textContent=world.clock.paused?"Tiếp tục":"Tạm dừng";});
$("#save").addEventListener("click",()=>{$("#notice").textContent=world.save()?"Đã lưu cục bộ trên thiết bị.":"Không thể lưu. Kiểm tra chế độ riêng tư hoặc dung lượng trình duyệt."});
$("#load").addEventListener("click",()=>{$("#notice").textContent=world.load()?"Đã tải bản lưu.":"Chưa có bản lưu hợp lệ.";render()});
$("#contribute").addEventListener("click",()=>{const npc=world.entities.all().find(n=>n.kind==="npc");if(npc)world.community.contribute("campus-welcome",npc.id,1);$("#notice").textContent="Đã đóng góp cho mục tiêu cộng đồng.";render()});
$("#group").addEventListener("click",()=>{const members=world.entities.all().filter(n=>n.kind==="npc");const id="community-meetup-"+(world.clock.day)+"-"+world.clock.minuteOfDay;if(world.groups.create({id,title:"Buổi gặp mặt cư dân",hostId:members[0]?.id,capacity:6})&&members[1])world.groups.join(id,members[1].id);$("#notice").textContent="Đã tạo hoạt động nhóm: buổi gặp mặt cư dân.";});
$("#dispatch-bus").addEventListener("click",()=>{const id=world.dispatchBus();$("#notice").textContent=id?"Xe buýt tuyến A đã xuất bến.":"Xe buýt hiện không sẵn sàng.";render()});
$("#collect-waste").addEventListener("click",()=>{const result=world.waste.collect("route-sanitation-a");$("#notice").textContent=result?"Đã thu gom "+result.collected+" đơn vị rác.":"Không thể chạy tuyến thu gom.";render()});
$("#health-intake").addEventListener("click",()=>{const npc=world.entities.all().find(n=>n.kind==="npc");const c=npc&&world.requestHealthcare(npc.id,"general",2);$("#notice").textContent=c?"Đã tiếp nhận yêu cầu y tế cho "+npc.name+".":"Không thể tiếp nhận yêu cầu.";render()});
$("#health-treat").addEventListener("click",()=>{const c=world.healthcare.treatNext("clinic-central");$("#notice").textContent=c?"Trạm y tế đã xử lý yêu cầu của "+c.personId+".":"Không có ca chờ hoặc thiếu nhân viên.";render()});
$("#education-enroll").addEventListener("click",()=>{const npc=world.entities.all().find(n=>n.kind==="npc");const e=npc&&world.enrollCommunityCourse(npc.id);$("#notice").textContent=e?"Đã đăng ký khóa Kỹ năng số cơ bản cho "+npc.name+".":"Không thể đăng ký, có thể NPC đã tham gia khóa này.";render()});
$("#emergency-report").addEventListener("click",()=>{const i=world.reportEmergency("medical","Quảng trường",2);const unit=i&&world.emergency.dispatch(i.id);$("#notice").textContent=unit?"Đã ghi nhận tình huống mẫu và điều động "+unit.id+".":"Không có đơn vị ứng cứu sẵn sàng.";render()});
$("#civic-submit").addEventListener("click",()=>{const r=world.reportCivicIssue("vệ sinh","Quảng trường","Đề nghị kiểm tra vệ sinh khu vực công cộng.");$("#notice").textContent=r?"Đã gửi phản ánh đô thị "+r.id+".":"Không thể gửi phản ánh.";render()});


$("#commerce-sale").addEventListener("click",()=>{const sale=world.sellStoreItem();$("#notice").textContent=sale?"Đã bán "+sale.quantity+" chai nước, thu "+sale.total+" xu.":"Không đủ hàng hoặc cửa hàng đang đóng.";render()});
$("#commerce-order").addEventListener("click",()=>{const npc=world.entities.all().find(n=>n.kind==="npc");const order=npc&&world.placeRestaurantOrder(npc.id);if(order)world.restaurants.advance(order.id,"preparing");$("#notice").textContent=order?"Nhà hàng đã nhận đơn "+order.id+".":"Không thể tạo đơn nhà hàng.";render()});
$("#commerce-room").addEventListener("click",()=>{const npc=world.entities.all().find(n=>n.kind==="npc");const booking=npc&&world.bookHotelRoom(npc.id);$("#notice").textContent=booking?"Đã giữ phòng khách sạn, tổng "+booking.total+" xu (chưa trừ ví NPC).":"Không còn phòng trống.";render()});
$("#commerce-supply").addEventListener("click",()=>{const order=world.supplyChain.all().find(x=>x.status==="ordered");const delivered=order&&world.deliverSupply(order.id);$("#notice").textContent=delivered?"Đã nhận "+delivered.quantity+" đơn vị hàng từ nhà cung ứng.":"Không có đơn cung ứng chờ giao.";render()});
$("#commerce-production").addEventListener("click",()=>{const job=world.manufacturing.all().find(x=>x.status==="in-progress");const result=job?world.manufacturing.complete(job.id):world.startProduction();$("#notice").textContent=result?(job?"Đã hoàn thành lệnh sản xuất.":"Đã bắt đầu lệnh sản xuất. Nhấn lại để hoàn tất."):"Thiếu nguyên liệu hoặc không thể sản xuất.";render()});
$("#commerce-support").addEventListener("click",()=>{const npc=world.entities.all().find(n=>n.kind==="npc");const ticket=npc&&world.createSupportTicket(npc.id);$("#notice").textContent=ticket?"Đã mở phiếu hỗ trợ "+ticket.id+".":"Không thể tạo phiếu hỗ trợ.";render()});

const mapCanvas=$("#world-map");let mapPointer=null;
mapCanvas.addEventListener("pointerdown",e=>{mapPointer={x:e.clientX,y:e.clientY,lastX:e.clientX,lastY:e.clientY,moved:false};mapCanvas.setPointerCapture(e.pointerId)});
mapCanvas.addEventListener("pointermove",e=>{if(!mapPointer)return;const dx=e.clientX-mapPointer.lastX,dy=e.clientY-mapPointer.lastY;if(Math.abs(e.clientX-mapPointer.x)+Math.abs(e.clientY-mapPointer.y)>4)mapPointer.moved=true;if(mapPointer.moved){world.panMap(dx*mapCanvas.width/mapCanvas.clientWidth,dy*mapCanvas.height/mapCanvas.clientHeight);drawWorldMap()}mapPointer.lastX=e.clientX;mapPointer.lastY=e.clientY});
mapCanvas.addEventListener("pointerup",e=>{if(!mapPointer)return;if(!mapPointer.moved){const rect=mapCanvas.getBoundingClientRect(),sx=(e.clientX-rect.left)*mapCanvas.width/rect.width,sy=(e.clientY-rect.top)*mapCanvas.height/rect.height,cam=world.camera.get(),cell=28*cam.zoom,x=Math.floor((sx-cam.x)/cell),y=Math.floor((sy-cam.y)/cell);const result=world.selectMapTile(x,y);$("#notice").textContent=result.tile?"Ô "+x+","+y+" · "+result.tile.terrain+" · "+(result.tile.walkable?"Có thể đi bộ":"Không thể đi bộ")+".":"Ngoài vùng bản đồ.";render()}mapPointer=null});
mapCanvas.addEventListener("pointercancel",()=>mapPointer=null);
$("#map-zoom-in").addEventListener("click",()=>{world.zoomMap(1.2,{x:360,y:240});drawWorldMap()});
$("#map-zoom-out").addEventListener("click",()=>{world.zoomMap(.83,{x:360,y:240});drawWorldMap()});
$("#map-reset").addEventListener("click",()=>{world.camera.center(12,12);world.camera.restore({x:12,y:12,zoom:1});world.mapDirector.update();selectedMapPath=[];drawWorldMap()});
$("#map-path").addEventListener("click",()=>{selectedMapPath=world.findMapPath({x:1,y:7},{x:12,y:6});$("#notice").textContent=selectedMapPath.length?"Đã tìm thấy đường đi gồm "+selectedMapPath.length+" ô.":"Không tìm thấy đường đi tới quảng trường.";drawWorldMap()});
$("#map-move-npc").addEventListener("click",()=>{const p=world.mapInteraction.getSelection();if(!p){$("#notice").textContent="Hãy chạm chọn một ô bản đồ trước.";return}const nearest=world.simulation.spatial.nearby(p.x,p.y,100)[0];const result=nearest&&world.moveNPCToTile(nearest.id,p.x,p.y);$("#notice").textContent=result?"Đã giao "+(world.entities.get(nearest.id)?.name??"NPC")+" di chuyển tới ô "+p.x+","+p.y+".":"Không tìm được đường đi tới ô này.";drawWorldMap()});
const weatherCycle=["clear","cloudy","rain","storm","fog","heatwave"];
$("#environment-weather").addEventListener("click",()=>{const current=world.weather.state.type;const next=weatherCycle[(weatherCycle.indexOf(current)+1)%weatherCycle.length];world.setWeather(next);$("#notice").textContent="Đã đổi thời tiết thành "+next+".";render()});

$("#building-plan").addEventListener("click",()=>{const b=world.planBuilding({id:"building-demo-"+Date.now(),name:"Tòa nhà mới NIAR",type:"residential",zoneId:"zone-central",levels:5,footprint:3,capacity:18,style:"tropical"});$("#notice").textContent=b?"Đã quy hoạch "+b.name+".":"Khu đất không phù hợp hoặc không đủ điều kiện quy hoạch.";render()});
$("#building-start").addEventListener("click",()=>{const b=world.buildings.all().find(x=>x.status==="planned");const p=b&&world.startBuildingProject(b.id,700,8);if(p)world.advanceBuildingProject(p.id,2);$("#notice").textContent=p?"Đã khởi công. Tiến độ ban đầu "+p.progress+"/"+p.requiredWork+".":"Không có công trình chờ khởi công.";render()});
$("#building-work").addEventListener("click",()=>{const p=world.construction.all().find(x=>x.status==="under-construction");const result=p&&world.advanceBuildingProject(p.id,2);$("#notice").textContent=result?"Đã cập nhật tiến độ xây dựng: "+result.progress+"/"+result.requiredWork+".":"Không có dự án đang xây.";render()});
$("#building-upgrade").addEventListener("click",()=>{const b=world.buildings.all().find(x=>x.status==="operational");const result=b&&world.upgradeBuilding(b.id,1);$("#notice").textContent=result?"Đã nâng cấp "+b.name+".":"Không có công trình phù hợp để nâng cấp.";render()});
$("#building-maintenance").addEventListener("click",()=>{const b=world.buildings.all().find(x=>x.status==="operational");const j=b&&world.scheduleBuildingMaintenance(b.id,120);const result=j&&world.completeBuildingMaintenance(j.id);$("#notice").textContent=result?"Đã hoàn tất bảo trì "+b.name+".":"Không thể tạo công việc bảo trì.";render()});
$("#add").addEventListener("click",()=>{const id="npc-"+crypto.randomUUID();const count=world.entities.all().filter(n=>n.kind==="npc").length+1;world.entities.add({id,kind:"npc",name:"Cư dân "+count,age:25+Math.floor(Math.random()*26),job:"Cư dân",activity:"personal",position:{x:Math.random()*12,y:Math.random()*8},needs:{hunger:85,thirst:90,energy:90,social:70,hygiene:90}});world.initializeResident(world.entities.get(id));const home=world.housing.all().find(h=>h.residents.length<h.capacity);if(home)world.housing.assign(home.id,id);$("#notice").textContent="Đã thêm cư dân mới. Cư dân có thể ứng tuyển vị trí phù hợp.";render()});
world.events.on("npc:activity",()=>render());world.events.on("career:salary-paid",()=>render());world.events.on("career:promoted",()=>render());world.events.on("career:hired",()=>render());world.events.on("career:training-completed",()=>render());world.events.on("transport:taxi-assigned",()=>render());world.events.on("transport:bus-dispatched",()=>render());world.events.on("infrastructure:utilities-updated",()=>render());
let previous=performance.now();
function frame(now){const dt=Math.min(.25,(now-previous)/1000);previous=now;world.tick(dt);requestAnimationFrame(frame)}
render();requestAnimationFrame(frame);
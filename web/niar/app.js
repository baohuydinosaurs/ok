import {WorldRuntime} from "./world/WorldRuntime.js";
const world=new WorldRuntime();
const $=s=>document.querySelector(s);
const roster=[
{id:"npc-linh",kind:"npc",name:"Linh",age:29,job:"Nhân viên văn phòng",activity:"working",needs:{hunger:78,thirst:65,energy:82,social:55,hygiene:91}},
{id:"npc-minh",kind:"npc",name:"Minh",age:34,job:"Quản lý vận hành",activity:"working",needs:{hunger:58,thirst:72,energy:64,social:82,hygiene:88}},
{id:"npc-an",kind:"npc",name:"An",age:27,job:"Thiết kế tự do",activity:"personal",needs:{hunger:88,thirst:45,energy:49,social:36,hygiene:76}}
];
if(!world.load()){roster.forEach(n=>world.entities.add(n));world.schedule.update(world.clock.minuteOfDay)}
const labels={hunger:"Đói",thirst:"Khát",energy:"Năng lượng",social:"Xã hội",hygiene:"Vệ sinh"};
const activity={sleeping:"Đang ngủ",preparing:"Chuẩn bị ngày mới",working:"Đang làm việc",eating:"Đang ăn",commuting:"Đang di chuyển",socializing:"Đang giao lưu",relaxing:"Đang thư giãn",personal:"Sinh hoạt cá nhân"};
function render(){
 $("#clock").textContent=world.clock.label;
 $("#population").textContent=world.entities.all().filter(n=>n.kind==="npc").length;
 $("#speed").value=String(world.clock.speed);
 const host=$("#people");host.replaceChildren();
 for(const npc of world.entities.all().filter(n=>n.kind==="npc")){
  const card=document.createElement("article");card.className="person";
  const head=document.createElement("div");head.className="person-head";
  const title=document.createElement("div");const name=document.createElement("h3");name.textContent=npc.name;const meta=document.createElement("p");meta.textContent=`${npc.age} tuổi · ${npc.job||"Chưa có công việc"}`;title.append(name,meta);
  const state=document.createElement("span");state.className="state";state.textContent=activity[npc.activity]||npc.activity;head.append(title,state);card.append(head);
  for(const [key,label] of Object.entries(labels)){const line=document.createElement("div");line.className="need";const caption=document.createElement("div");caption.className="need-label";const t=document.createElement("span");t.textContent=label;const val=document.createElement("b");val.textContent=Math.round(npc.needs[key])+"%";caption.append(t,val);const track=document.createElement("div");track.className="track";const fill=document.createElement("i");fill.style.width=Math.max(0,Math.min(100,npc.needs[key]))+"%";track.append(fill);line.append(caption,track);card.append(line)}
  const actions=document.createElement("div");actions.className="actions";const act=document.createElement("button");act.textContent="Tự chăm sóc";act.addEventListener("click",()=>{const result=world.actForNPC(npc.id);$("#notice").textContent=npc.name+" chọn hành động: "+result;render()});const chat=document.createElement("button");chat.textContent="Tạo kỷ niệm";chat.className="quiet";chat.addEventListener("click",()=>{world.memories.remember(npc.id,{tag:"player_interaction",summary:"Có một tương tác với người chơi.",minute:(world.clock.day-1)*1440+world.clock.minuteOfDay});$("#notice").textContent="Đã lưu một ký ức cho "+npc.name;render()});actions.append(act,chat);card.append(actions);host.append(card);
 }
}
$("#speed").addEventListener("change",e=>{world.clock.setSpeed(e.target.value);render()});
$("#pause").addEventListener("click",()=>{world.clock.setPaused(!world.clock.paused);$("#pause").textContent=world.clock.paused?"Tiếp tục":"Tạm dừng";});
$("#save").addEventListener("click",()=>{$("#notice").textContent=world.save()?"Đã lưu cục bộ trên thiết bị.":"Không thể lưu. Kiểm tra chế độ riêng tư hoặc dung lượng trình duyệt."});
$("#load").addEventListener("click",()=>{$("#notice").textContent=world.load()?"Đã tải bản lưu.":"Chưa có bản lưu hợp lệ.";render()});
$("#add").addEventListener("click",()=>{const id="npc-"+crypto.randomUUID();const count=world.entities.all().filter(n=>n.kind==="npc").length+1;world.entities.add({id,kind:"npc",name:"Cư dân "+count,age:25+Math.floor(Math.random()*26),job:"Cư dân",activity:"personal",needs:{hunger:85,thirst:90,energy:90,social:70,hygiene:90}});$("#notice").textContent="Đã thêm cư dân mới.";render()});
world.events.on("npc:activity",()=>render());
let previous=performance.now();
function frame(now){const dt=Math.min(.25,(now-previous)/1000);previous=now;world.tick(dt);requestAnimationFrame(frame)}
render();requestAnimationFrame(frame);
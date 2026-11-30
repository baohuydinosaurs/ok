import {mountBookScene} from "./book-scene.js";
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduceMotion=matchMedia("(prefers-reduced-motion: reduce)").matches;
const pages=["intro","vision","engineering","studio","products","capabilities","future"];
const labels=["THE OPENING PAGE","THE ORIGIN","THE STRUCTURE","CREATIVE STUDIO","OBJECTS IN SPACE","THE ECOSYSTEM","BEYOND THE KNOWN"];
const host=$("#page-host");
let current="intro",locked=false,bookScene=null,productScene=null,productObserver=null;
function announce(message){const el=$("#experience-status");el.textContent=message;el.classList.add("is-visible");clearTimeout(announce.timer);announce.timer=setTimeout(()=>el.classList.remove("is-visible"),1700);}
function updateNavigation(){
 const i=pages.indexOf(current),n=String(i+1).padStart(2,"0"),total=String(pages.length).padStart(2,"0");
 $("#world-kicker").textContent=labels[i];$("#world-page-number").textContent=n+" / "+total;
 $("#page-progress").textContent=n+" / "+total;$("#page-prev").disabled=i===0;$("#page-next").disabled=i===pages.length-1;
}
function animatePageItems(target){
 const scroller=$(".page-scroll",target);
 const selector=".section-meta,.chapter-card,.principle-grid article,.visual-tile,.engineering-grid article,.ecosystem-grid article,.future-steps>div,.story-columns,.manifesto-grid,.vision-quote blockquote";
 const items=$(selector,target);
 if(reduceMotion){items.forEach(el=>el.classList.add("reveal-item","is-revealed"));return;}
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add("is-revealed");observer.unobserve(entry.target);}
 }),{root:scroller,threshold:.12,rootMargin:"0px 0px -30px 0px"});
 items.forEach((el,i)=>{if(el.classList.contains("is-revealed"))return;el.classList.add("reveal-item");el.style.setProperty("--reveal-delay",Math.min(i%4,3)*75+"ms");observer.observe(el);});
}
function revealPage(page){
 const target=$('[data-page="'+page+'"]');if(!target)return;
 target.classList.remove("is-exiting");target.classList.add("is-active");
 const scroller=$(".page-scroll",target);if(scroller)scroller.scrollTop=0;
 animatePageItems(target);current=page;updateNavigation();
}
function setProductDetails(key){
 const data={
 book:{title:"The Origin Book",description:"Một cuốn art-book ba chiều tượng trưng cho tri thức, câu chuyện và những ý tưởng được lưu giữ qua từng lớp nội dung.",material:"Bìa vải · Giấy ép",form:"Editorial object",interaction:"Xoay · Quan sát",name:"THE ORIGIN BOOK",index:"01 / 04"},
 orb:{title:"The Core Orb",description:"Một lõi năng lượng trừu tượng đại diện cho điểm giao giữa tư duy, dữ liệu và các chiều không gian sáng tạo.",material:"Pha lê · Ánh sáng",form:"Spatial object",interaction:"Xoay · Phóng to",name:"THE CORE ORB",index:"02 / 04"},
 keyboard:{title:"The Key System",description:"Một hệ phím cơ học mô phỏng công cụ sáng tạo, nơi từng thao tác nhỏ góp phần hình thành cấu trúc lớn.",material:"Hợp kim · Keycaps",form:"Interactive device",interaction:"Xoay · Khám phá",name:"THE KEY SYSTEM",index:"03 / 04"},
 robot:{title:"The Studio Bot",description:"Một thực thể robot tối giản đại diện cho khả năng tự động hóa, trợ lý sáng tạo và sự phối hợp giữa con người với công cụ.",material:"Ceramic · Titanium",form:"Concept companion",interaction:"Xoay · Quan sát",name:"THE STUDIO BOT",index:"04 / 04"}
 }[key];
 if(!data)return;
 $("#detail-index").textContent=data.index+" — OBJECT STUDY";$("#product-title").textContent=data.title;$("#product-description").textContent=data.description;
 $("#product-material").textContent=data.material;$("#product-form").textContent=data.form;$("#product-interaction").textContent=data.interaction;
 $("#stage-index").textContent=data.index;$("#stage-name").textContent=data.name;
 $$(".product-choice").forEach(b=>{const active=b.dataset.product===key;b.classList.toggle("is-active",active);b.setAttribute("aria-pressed",String(active));});
 productScene?.setProduct(key);
}
async function mountProduct(){
 if(productScene||current!=="products")return;
 const stage=$("#product-stage");if(!stage)return;
 try{
  const mod=await import("./product-scene.js");
  productScene=await mod.mountProductScene({canvas:$("#product-canvas"),stage,onReady:()=>$("#stage-loading").hidden=true,onFallback:()=>{$("#stage-loading").hidden=true;$("#stage-fallback").hidden=false;}});
  productScene?.setProduct("book");
  productObserver=new IntersectionObserver(entries=>productScene?.setVisible(entries[0].isIntersecting&&!document.hidden),{threshold:.05});
  productObserver.observe(stage);
 }catch(error){$("#stage-loading").hidden=true;$("#stage-fallback").hidden=false;console.warn("3D product viewport fallback",error);}
}
async function navigate(page){
 if(!pages.includes(page)||page===current||locked)return;
 locked=true;const old=$('[data-page="'+current+'"]');
 if(productScene&&page!=="products")productScene.setVisible(false);
 bookScene?.setVisible(true);const cameraMove=bookScene?.zoomToPage(pages.indexOf(page));old?.classList.add("is-exiting");$("#book-world").classList.add("is-transitioning");
 if(!reduceMotion)await new Promise(resolve=>setTimeout(resolve,500));
 old?.classList.remove("is-active","is-exiting");revealPage(page);$("#book-world").classList.remove("is-transitioning");
 if(cameraMove)await cameraMove;bookScene?.setVisible(false);
 if(page==="products")await mountProduct();if(productScene&&page==="products")productScene.setVisible(true);
 if(!reduceMotion){const flash=$("#transition-flash");flash.classList.remove("is-flashing");void flash.offsetWidth;flash.classList.add("is-flashing");}
 locked=false;
}
function goHome(){navigate("intro");}
async function openBook(){
 if(locked||$("#book-world").classList.contains("is-open"))return;
 locked=true;announce("ĐANG MỞ NEON TRINER…");
 try{await bootPromise;await initPromise;await bookScene?.openBook();}catch(error){console.warn("Book opening animation fallback",error);}
 $("#cover-screen").classList.add("is-opening");$("#book-world").classList.add("is-open");
 const cameraMove=bookScene?.zoomToPage(0);revealPage("intro");if(cameraMove)await cameraMove;bookScene?.setVisible(false);locked=false;
}
async function boot(){
 try{
  const response=await fetch("./pages.html",{cache:"no-cache"});
  if(!response.ok)throw new Error("pages.html HTTP "+response.status);
  host.innerHTML=await response.text();
 }catch(error){
  console.error("NEON TRINER page content failed to load",error);
  host.innerHTML='<section class="load-error"><h1>Không thể mở nội dung sách</h1><p>Vui lòng tải lại trang. Nếu lỗi tiếp tục, kiểm tra kết nối tới tệp pages.html.</p></section>';
  return;
 }
 host.addEventListener("pointermove",e=>{
  if(!matchMedia("(pointer:fine)").matches)return;
  const card=e.target.closest(".chapter-card");if(!card)return;
  const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  card.style.transform="perspective(850px) rotateX("+(-y*5).toFixed(2)+"deg) rotateY("+(x*6).toFixed(2)+"deg) translateY(-5px)";
},{passive:true});
host.addEventListener("pointerleave",e=>{const card=e.target.closest?.(".chapter-card");if(card)card.style.transform="";},true);
host.addEventListener("click",e=>{
  const open=e.target.closest("[data-open-page]");if(open){e.preventDefault();navigate(open.dataset.openPage);return;}
  const home=e.target.closest("[data-home]");if(home){e.preventDefault();goHome();return;}
  const choice=e.target.closest(".product-choice");if(choice)setProductDetails(choice.dataset.product);
 });
 $("#page-prev").addEventListener("click",()=>navigate(pages[Math.max(0,pages.indexOf(current)-1)]));
 $("#page-next").addEventListener("click",()=>navigate(pages[Math.min(pages.length-1,pages.indexOf(current)+1)]));
 updateNavigation();
}
const initPromise=mountBookScene({canvas:$("#book-canvas"),onReady:()=>document.body.classList.add("scene-ready"),onFallback:()=>document.body.classList.add("scene-fallback")}).then(scene=>(bookScene=scene)).catch(error=>{console.warn("Book scene fallback",error);document.body.classList.add("scene-fallback");return null;});
$("#open-book").addEventListener("click",openBook);
document.addEventListener("keydown",e=>{
 if(e.key==="Escape"&&current!=="intro"&&$("#book-world").classList.contains("is-open"))navigate("intro");
 if(e.key==="ArrowRight"&&!["INPUT","TEXTAREA"].includes(document.activeElement.tagName))navigate(pages[Math.min(pages.length-1,pages.indexOf(current)+1)]);
 if(e.key==="ArrowLeft"&&!["INPUT","TEXTAREA"].includes(document.activeElement.tagName))navigate(pages[Math.max(0,pages.indexOf(current)-1)]);
});
document.addEventListener("visibilitychange",()=>{const world=$("#book-world");bookScene?.setVisible(!document.hidden&&(!world.classList.contains("is-open")||world.classList.contains("is-transitioning")));productScene?.setVisible(!document.hidden&&current==="products");});
window.addEventListener("pagehide",()=>{bookScene?.dispose();productScene?.dispose();},{once:true});
const bootPromise=boot();

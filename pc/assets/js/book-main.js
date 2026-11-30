import {mountBookScene} from "./book-scene.js";
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduceMotion=matchMedia("(prefers-reduced-motion: reduce)").matches;
const pages=["intro","vision","engineering","studio","products","capabilities","future"];
const labels=["THE OPENING PAGE","THE ORIGIN","THE STRUCTURE","CREATIVE STUDIO","OBJECTS IN SPACE","THE ECOSYSTEM","BEYOND THE KNOWN"];
const chapters=["vision","engineering","studio","products","capabilities","future"];
const chapterNames=["TẦM NHÌN","KỸ NGHỆ","SÁNG TẠO","SẢN PHẨM 3D","HỆ SINH THÁI","TƯƠNG LAI"];
const host=$("#page-host");
let current="intro",selectedChapter=0,spread=0,locked=false,bookScene=null,productScene=null,bootPromise;
function announce(message){const el=$("#experience-status");el.textContent=message;el.classList.add("is-visible");clearTimeout(announce.timer);announce.timer=setTimeout(()=>el.classList.remove("is-visible"),1700);}
function icons(root=document){window.lucide?.createIcons?.({root,attrs:{class:"lucide-icon", "stroke-width":1.7}});}
function updateNavigation(){
 const i=pages.indexOf(current),n=String(i+1).padStart(2,"0"),total=String(pages.length).padStart(2,"0");
 $("#world-kicker").textContent=labels[i];$("#world-page-number").textContent=n+" / "+total;
 $("#page-progress").textContent=n+" / "+total;$("#page-prev").disabled=i===0;$("#page-next").disabled=i===pages.length-1;
}
function animatePageItems(target){
 const scroller=$(".page-scroll",target);
 const selector=".section-meta,.chapter-card,.principle-grid article,.visual-tile,.engineering-grid article,.ecosystem-grid article,.future-steps>div,.story-columns,.manifesto-grid,.vision-quote blockquote";
 const items=$$(selector,target);
 if(reduceMotion){items.forEach(el=>el.classList.add("reveal-item","is-revealed"));return;}
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add("is-revealed");observer.unobserve(entry.target);}
 }),{root:scroller,threshold:.12,rootMargin:"0px 0px -30px 0px"});
 items.forEach((el,i)=>{if(el.classList.contains("is-revealed"))return;el.classList.add("reveal-item");el.style.setProperty("--reveal-delay",Math.min(i%4,3)*65+"ms");observer.observe(el);});
}
function revealPage(page){
 const target=$('[data-page="'+page+'"]');if(!target)return;
 $$(".world-page").forEach(p=>{if(p!==target)p.classList.remove("is-active","is-exiting");});
 target.classList.remove("is-exiting");target.classList.add("is-active");
 const scroller=$(".page-scroll",target);if(scroller)scroller.scrollTop=0;
 animatePageItems(target);current=page;updateNavigation();
}
function showReader(){
 document.body.classList.remove("in-chapter");
 $("#book-world").classList.remove("is-open");
 $("#book-reader").classList.add("is-visible");
 bookScene?.setVisible(true);
}
async function setSelectedChapter(index){
 selectedChapter=Math.max(0,Math.min(5,index));
 const page=Math.floor(selectedChapter/2)+1;
 if(page!==spread){spread=page;await bookScene?.flipTo(spread);}
 bookScene?.setSelectedChapter(selectedChapter);
 $("#reader-counter").textContent="CHƯƠNG "+String(selectedChapter+1).padStart(2,"0")+" · "+String(spread).padStart(2,"0")+" / 03";
 $("#reader-open-chapter").disabled=false;
 $$("#reader-chapters button").forEach(b=>{const active=Number(b.dataset.readerChapterIndex)===selectedChapter;b.classList.toggle("is-active",active);b.setAttribute("aria-pressed",String(active));});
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
  const observer=new IntersectionObserver(entries=>productScene?.setVisible(entries[0].isIntersecting&&!document.hidden),{threshold:.05});
  observer.observe(stage);
 }catch(error){$("#stage-loading").hidden=true;$("#stage-fallback").hidden=false;console.warn("3D product viewport fallback",error);}
}
async function navigate(page){
 if(!pages.includes(page)||locked)return;
 if(page===current&&document.body.classList.contains("in-chapter"))return;
 locked=true;const old=$('[data-page="'+current+'"]');
 if(productScene&&page!=="products")productScene.setVisible(false);
 $("#book-reader").classList.remove("is-visible");document.body.classList.add("in-chapter");
 old?.classList.add("is-exiting");
 const cameraMove=bookScene?.zoomToChapter();
 if(!reduceMotion)await new Promise(resolve=>setTimeout(resolve,580));
 old?.classList.remove("is-active","is-exiting");revealPage(page);
 if(cameraMove)await cameraMove;
 bookScene?.setVisible(false);
 if(page==="products")await mountProduct();
 if(productScene&&page==="products")productScene.setVisible(true);
 $("#book-world").classList.add("is-open");icons($("#book-world"));
 locked=false;
}
async function returnToBook(){
 if(locked||!document.body.classList.contains("in-chapter"))return;
 locked=true;productScene?.setVisible(false);
 const old=$('[data-page="'+current+'"]');old?.classList.add("is-exiting");
 const cameraMove=bookScene?.returnToBook();
 if(!reduceMotion)await new Promise(resolve=>setTimeout(resolve,420));
 old?.classList.remove("is-active","is-exiting");
 document.body.classList.remove("in-chapter");$("#book-world").classList.remove("is-open");
 $("#book-reader").classList.add("is-visible");
 if(cameraMove)await cameraMove;
 bookScene?.setVisible(true);locked=false;
}
async function openBook(){
 if(locked||$("#book-reader").classList.contains("is-visible"))return;
 locked=true;announce("ĐANG MỞ BÌA NEON TRINER…");
 try{await bootPromise;await initPromise;await bookScene?.openBook();}
 catch(error){console.warn("Book opening animation fallback",error);}
 $("#cover-screen").classList.add("is-opening");$("#book-reader").classList.add("is-visible");
 bookScene?.setVisible(true);locked=false;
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
 $$("#reader-chapters button").forEach((b,i)=>{b.dataset.readerChapterIndex=String(i);});
 host.addEventListener("pointermove",e=>{
  if(!matchMedia("(pointer:fine)").matches)return;
  const card=e.target.closest(".chapter-card");if(!card)return;
  const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  card.style.transform="perspective(850px) rotateX("+(-y*4).toFixed(2)+"deg) rotateY("+(x*5).toFixed(2)+"deg) translateY(-4px)";
 },{passive:true});
 host.addEventListener("pointerleave",e=>{const card=e.target.closest?.(".chapter-card");if(card)card.style.transform="";},true);
 host.addEventListener("click",e=>{
  const open=e.target.closest("[data-open-page]");if(open){e.preventDefault();navigate(open.dataset.openPage);return;}
  const home=e.target.closest("[data-home]");if(home){e.preventDefault();returnToBook();return;}
  const choice=e.target.closest(".product-choice");if(choice)setProductDetails(choice.dataset.product);
 });
 $("#page-prev").addEventListener("click",()=>navigate(pages[Math.max(0,pages.indexOf(current)-1)]));
 $("#page-next").addEventListener("click",()=>navigate(pages[Math.min(pages.length-1,pages.indexOf(current)+1)]));
 $("#return-to-book").addEventListener("click",returnToBook);
 $("#book-world").addEventListener("click",e=>{if(e.target.closest(".world-brand[data-home]")){e.preventDefault();returnToBook();}});
 $("#reader-chapters").addEventListener("click",async e=>{const b=e.target.closest("[data-reader-chapter]");if(b)await setSelectedChapter(chapters.indexOf(b.dataset.readerChapter));});
 $("#reader-open-chapter").addEventListener("click",()=>navigate(chapters[selectedChapter]));
 $("#reader-prev").addEventListener("click",async()=>{if(spread>0){spread--;await bookScene?.flipTo(spread);if(spread===0){selectedChapter=-1;$("#reader-open-chapter").disabled=true;$("#reader-counter").textContent="MỞ ĐẦU · 00 / 03";$("#reader-chapters button").forEach(b=>b.classList.remove("is-active"));}else await setSelectedChapter(Math.max(0,(spread-1)*2));}});
 $("#reader-next").addEventListener("click",async()=>{if(spread<3){spread++;await bookScene?.flipTo(spread);await setSelectedChapter(Math.min(5,Math.max(0,(spread-1)*2)));}});
 updateNavigation();icons(document);
}
const initPromise=mountBookScene({canvas:$("#book-canvas"),onReady:()=>document.body.classList.add("scene-ready"),onFallback:()=>document.body.classList.add("scene-fallback")}).then(scene=>(bookScene=scene)).catch(error=>{console.warn("Book scene fallback",error);document.body.classList.add("scene-fallback");return null;});
$("#open-book").addEventListener("click",openBook);
document.addEventListener("keydown",e=>{
 if(e.key==="Escape"&&document.body.classList.contains("in-chapter"))returnToBook();
 if(!$("#book-reader").classList.contains("is-visible"))return;
 if(e.key==="ArrowRight"&&spread<3){spread++;bookScene?.flipTo(spread);if(spread>0)setSelectedChapter(Math.min(5,(spread-1)*2));}
 if(e.key==="ArrowLeft"&&spread>0){spread--;bookScene?.flipTo(spread);if(spread===0){$("#reader-open-chapter").disabled=true;$("#reader-counter").textContent="MỞ ĐẦU · 00 / 03";$("#reader-chapters button").forEach(b=>b.classList.remove("is-active"));}else setSelectedChapter(Math.max(0,(spread-1)*2));}
});
document.addEventListener("visibilitychange",()=>{const reader=$("#book-reader").classList.contains("is-visible");bookScene?.setVisible(!document.hidden&&reader);productScene?.setVisible(!document.hidden&&current==="products"&&document.body.classList.contains("in-chapter"));});
window.addEventListener("pagehide",()=>{bookScene?.dispose();productScene?.dispose();},{once:true});
bootPromise=boot();

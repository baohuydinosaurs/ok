// NEON TRINER · interaction layer
// Lucian UX/UI patterns adapted: #039 sliding tabs, #205 kinetic type, #216 staggered hero, #214 bento interactions.
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

const books = [
  {
    title:"01 · Khởi nguồn",
    pages:[
      ["Một ý tưởng nhỏ có thể mở ra một không gian lớn.","Tia sáng đầu tiên","Mọi hành trình sáng tạo đều bắt đầu bằng một câu hỏi. Điều gì sẽ xảy ra nếu ta có thể biến trí tưởng tượng thành một trải nghiệm có thể chạm tới?","NEON TRINER bắt đầu từ câu hỏi ấy. Một hệ tư duy nơi công nghệ không đứng tách rời nghệ thuật, và mỗi chi tiết đều góp phần tạo nên một thế giới thống nhất."],
      ["Tư duy là nơi mọi thứ bắt đầu.","Một câu hỏi mở","Ý tưởng không cần xuất hiện dưới dạng một lời giải hoàn chỉnh. Đôi khi nó chỉ là một giả thuyết, một nét phác hoặc một điều ta chưa từng thử.","Điều quan trọng là giữ cho câu hỏi đủ rộng để khám phá, đồng thời đủ rõ để biến thành những bước đi có thể kiểm chứng."],
      ["Từ trực giác đến một tầm nhìn có cấu trúc.","Định hình tầm nhìn","Tầm nhìn giúp kết nối những mảnh ý tưởng rời rạc thành một hướng đi chung. Nó trả lời vì sao dự án tồn tại và trải nghiệm nào muốn tạo ra.","Mỗi quyết định thiết kế, kỹ thuật và nội dung đều cần phục vụ câu chuyện lớn hơn thay vì chỉ tạo hiệu ứng nhất thời."],
      ["Một thế giới tốt cần có quy luật.","Nguyên tắc sáng tạo","Sáng tạo không đối lập với cấu trúc. Một hệ thống tốt tạo không gian để thử nghiệm mà không làm mất đi tính nhất quán.","NEON TRINER đặt sự rõ ràng, khả năng mở rộng, tính trung thực và trải nghiệm con người làm những nguyên tắc dẫn đường."],
      ["Công nghệ là chất liệu, không phải đích đến.","Con người ở trung tâm","Công nghệ có giá trị khi nó giúp con người hiểu, tạo, khám phá hoặc kết nối tốt hơn. Sự phức tạp không tự động tạo nên giá trị.","Vì vậy mọi hiệu ứng, tương tác và tính năng đều cần một lý do tồn tại, một cách sử dụng rõ ràng và một phương án dự phòng."],
      ["FROM NOTHING TO INFINITY.","Mở ra chương tiếp theo","Một ý tưởng chỉ thật sự tiến về phía trước khi nó được thử nghiệm, hoàn thiện và chia sẻ. Tầm nhìn trở thành hành động qua từng phiên bản.","Chương tiếp theo là quá trình biến những nguyên tắc này thành một hệ trải nghiệm có thể chạm, quan sát và khám phá."]
    ]
  },
  {
    title:"02 · Kỹ nghệ",
    pages:[
      ["Một trải nghiệm vững chắc bắt đầu từ nền móng.","Kiến trúc có chủ đích","Kiến trúc phần mềm tổ chức trách nhiệm, dữ liệu và vòng đời của từng thành phần. Ranh giới rõ giúp thay đổi một phần mà không làm sụp đổ phần còn lại.","NEON TRINER hướng đến các mô-đun độc lập, giao diện có hợp đồng rõ ràng và quy trình kiểm thử có thể lặp lại."],
      ["Hiệu năng là một phần của thiết kế.","Mượt mà từ nền tảng","Tốc độ không chỉ là con số FPS. Cảm giác phản hồi, độ ổn định khung hình, thời gian tải và mức tiêu thụ tài nguyên cùng tạo nên trải nghiệm.","Tải lười, giới hạn tài nguyên, dọn dẹp bộ nhớ và giảm chất lượng thích ứng giúp hiệu ứng đẹp mà không trở thành gánh nặng."],
      ["Dữ liệu cần được tôn trọng.","Dữ liệu & trạng thái","Mỗi tương tác phải có trạng thái nguồn rõ ràng. Nội dung, lựa chọn và tiến trình cần được quản lý nhất quán thay vì phân tán trong nhiều đoạn mã.","Khả năng phục hồi, xác thực dữ liệu và xử lý lỗi là một phần của trải nghiệm, không phải việc để đến cuối dự án."],
      ["Một hệ thống tốt có thể phát triển.","Mô-đun & khả năng mở rộng","Từ thành phần giao diện đến renderer 3D, mỗi mô-đun nên có trách nhiệm cụ thể và cách giao tiếp được định nghĩa.","Điều này giúp thêm tính năng, thay renderer hoặc tối ưu thiết bị mà không phải viết lại toàn bộ sản phẩm."],
      ["Kiểm thử biến lời hứa thành bằng chứng.","Chất lượng có thể kiểm chứng","Một tính năng chỉ nên được gọi là hoàn thiện sau khi hành vi chính, trạng thái lỗi, khả năng truy cập và hiệu năng đã được kiểm tra.","Ghi lại môi trường, bước tái hiện và kết quả giúp phát hiện hồi quy, đồng thời giữ cho tuyên bố kỹ thuật luôn trung thực."],
      ["ENGINEERING BUILDS THE FOUNDATION.","Từ nền móng đến trải nghiệm","Kỹ thuật không phải lớp vô hình đứng sau sản phẩm. Nó quyết định sự tin cậy, nhịp điệu và khả năng phát triển của toàn bộ trải nghiệm.","Một nền móng tốt cho phép sáng tạo đi xa hơn mà không đánh đổi sự ổn định."]
    ]
  },
  {
    title:"03 · Sáng tạo",
    pages:[
      ["Hình ảnh là ngôn ngữ của cảm nhận.","Từ 2D đến 3D","Đồ họa hai chiều tạo nhịp điệu, phân cấp và bản sắc. Không gian ba chiều bổ sung chiều sâu, chất liệu và cảm giác hiện diện.","Hai thế giới này không cạnh tranh. Chúng kết hợp để kể chuyện, dẫn hướng và làm rõ ý tưởng."],
      ["Chuyển động cần có nhịp điệu.","Motion with meaning","Chuyển động dẫn mắt, xác nhận hành động và tạo cảm giác liên tục giữa các trạng thái. Mỗi hiệu ứng nên có điểm bắt đầu, phản hồi và kết thúc rõ.","Ưu tiên opacity và transform, tránh hoạt ảnh liên tục trên quá nhiều phần tử, đồng thời tôn trọng thiết lập giảm chuyển động."],
      ["Vật thể kể chuyện bằng hình khối.","Sản phẩm trong không gian","Một mô hình 3D tốt cần có hình dáng dễ hiểu, ánh sáng có chủ đích và điều khiển tự nhiên. Người xem phải biết họ có thể xoay, kéo hoặc chọn gì.","Các mẫu trong khu trưng bày được dựng bằng hình học thủ tục, giúp tải nhanh và có thể thay đổi ngay trong trình duyệt."],
      ["Chi tiết tạo nên cảm giác chạm.","Chất liệu & ánh sáng","Kim loại, kính, giấy, vải và ánh sáng phản xạ gợi lên những cảm nhận khác nhau. Chúng cần được sử dụng có tiết chế để giữ nội dung dễ đọc.","Độ tương phản, vùng sáng và bóng đổ được cân bằng để hiệu ứng không lấn át thông tin."],
      ["Thiết kế tốt vẫn phải dễ dùng.","Tương tác có chủ đích","Hover chỉ là phần bổ sung. Mọi thao tác quan trọng cần có thể thực hiện bằng chuột, bàn phím hoặc cảm ứng.","Trạng thái focus, nhãn truy cập và phản hồi sau thao tác giúp trải nghiệm bao quát hơn."],
      ["CREATIVITY GIVES IDEAS A FORM.","Từ hình ảnh đến trải nghiệm","Sáng tạo không dừng ở một khung hình đẹp. Nó kết nối hình ảnh, âm thanh, chuyển động, nội dung và hành động thành một câu chuyện có thể khám phá.","Đó là cách một ý tưởng rời khỏi trang giấy và trở thành một thế giới tương tác."]
    ]
  },
  {
    title:"04 · Vô hạn",
    pages:[
      ["Một chân trời mới luôn ở phía trước.","Không gian mở","Mỗi công nghệ mới mở ra những khả năng, nhưng không phải khả năng nào cũng cần được sử dụng. Lựa chọn đúng quan trọng hơn chạy theo mọi xu hướng.","NEON TRINER xem thử nghiệm là một quá trình có kiểm soát, nơi ý tưởng mới được đánh giá bằng giá trị và tác động thực tế."],
      ["Sự tiến bộ cần được ghi nhận.","Phiên bản & tiến hóa","Một sản phẩm trưởng thành qua nhiều vòng lặp. Mỗi phiên bản nên giữ lại điều đang hoạt động, sửa điều chưa tốt và ghi nhận lý do thay đổi.","Lịch sử rõ ràng giúp đội ngũ hiểu sản phẩm đã đi qua đâu và vì sao nó trở thành hình hài hiện tại."],
      ["Mở rộng không có nghĩa là phức tạp hóa.","Khả năng tiếp cận","Một hệ thống có thể mạnh mà vẫn dễ hiểu. Cấu trúc nội dung, ngôn ngữ và điều khiển cần giúp người mới tìm thấy điểm bắt đầu.","Hiệu ứng chỉ nên tăng chiều sâu, không tạo rào cản cho người dùng hoặc thiết bị có giới hạn."],
      ["Chất lượng là một hành trình liên tục.","Tối ưu và hoàn thiện","Đo lường, quan sát và kiểm thử giúp phát hiện điểm nghẽn trước khi chúng trở thành trải nghiệm tệ.","Mục tiêu là giữ nhịp tương tác ổn định trên phần cứng thực tế, với chất lượng hình ảnh thích ứng theo khả năng thiết bị."],
      ["Tạo ra điều có ý nghĩa.","Tương lai do ta kiến tạo","Tương lai không chỉ là những hình ảnh xa xôi. Nó được tạo nên từ các lựa chọn kỹ thuật, quyết định thiết kế và cách ta sử dụng công nghệ hôm nay.","Mỗi bước tiến cần có trách nhiệm với con người, dữ liệu và môi trường mà nó tác động."],
      ["FROM NOTHING TO INFINITY.","Cánh cửa vẫn mở","Không có một trang cuối cố định cho sáng tạo. Có những câu hỏi mới, những hình thức mới và những thế giới chưa được khám phá.","Cảm ơn bạn đã bước vào NEON TRINER. Hành trình tiếp theo bắt đầu từ ý tưởng của chính bạn."]
    ]
  }
];

const reader = {
  index:0,page:0,busy:false,
  elements:{
    title:$("#reader-title"),leftCopy:$("#page-left-copy"),heading:$("#page-heading"),
    copy:$("#page-copy"),copy2:$("#page-copy-2"),leftNum:$("#page-left-number"),
    leftPage:$("#left-page-number"),rightPage:$("#right-page-number"),
    label:$(".page-right .page-label"),turn:$("#page-turn"),prev:$("#page-prev"),
    next:$("#page-next"),progress:$("#reader-progress-label"),bar:$("#reader-progress-bar"),
    counter:$("#book-counter"),toast:$("#reader-toast")
  }
};
function showToast(message){
  const el=reader.elements.toast;el.textContent=message;el.classList.add("is-visible");
  clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>el.classList.remove("is-visible"),2100);
}
function renderSpread(){
  const b=books[reader.index],p=b.pages[reader.page],n=reader.page*2+1;
  reader.elements.title.textContent=b.title;
  reader.elements.leftCopy.textContent=p[0];reader.elements.heading.textContent=p[1];
  reader.elements.copy.textContent=p[2];reader.elements.copy2.textContent=p[3];
  reader.elements.leftNum.textContent=String(n).padStart(2,"0");
  reader.elements.leftPage.textContent=String(n).padStart(2,"0");
  reader.elements.rightPage.textContent=String(n+1).padStart(2,"0");
  reader.elements.label.textContent="CHAPTER / "+String(reader.page+1).padStart(2,"0");
  reader.elements.progress.textContent="TRANG "+String(reader.page+1).padStart(2,"0")+" / 06";
  reader.elements.bar.style.width=((reader.page+1)/6*100)+"%";
  reader.elements.prev.disabled=reader.page===0;reader.elements.next.disabled=reader.page===5;
  reader.elements.counter.textContent=String(reader.index+1).padStart(2,"0")+" — 04";
}
function turnPage(direction){
  if(reader.busy)return;
  const next=reader.page+direction;
  if(next<0||next>=6)return;
  reader.busy=true;
  const el=reader.elements.turn;
  el.dataset.direction=direction>0?"next":"prev";
  el.classList.remove("is-turning");
  void el.offsetWidth;
  el.classList.add("is-turning");
  setTimeout(()=>{
    reader.page=next;renderSpread();
  },reduceMotion?0:380);
  setTimeout(()=>{el.classList.remove("is-turning");reader.busy=false;},reduceMotion?0:880);
}
function selectBook(index){
  reader.index=index;reader.page=0;renderSpread();
  $$(".book-card").forEach((button,i)=>{
    const active=i===index;button.classList.toggle("is-selected",active);
    button.setAttribute("aria-pressed",String(active));
  });
  showToast("Đã mở "+books[index].title);
}
$$(".book-card").forEach((button)=>{
  button.addEventListener("click",()=>selectBook(Number(button.dataset.book)));
});
reader.elements.prev.addEventListener("click",()=>turnPage(-1));
reader.elements.next.addEventListener("click",()=>turnPage(1));
$("#reader-book").addEventListener("keydown",e=>{
  if(e.key==="ArrowLeft")turnPage(-1);
  if(e.key==="ArrowRight")turnPage(1);
});
renderSpread();

// Reveal elements only when they enter the viewport. No scroll-loop work.
const revealObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add("is-visible");revealObserver.unobserve(entry.target);}
  });
},{threshold:.12,rootMargin:"0px 0px -35px 0px"});
$$(".reveal").forEach((el,i)=>{el.style.setProperty("--delay",Math.min(i%5,4)*85+"ms");revealObserver.observe(el);});
if(reduceMotion)$$(".reveal").forEach(el=>el.classList.add("is-visible"));

// Lucian #216-inspired word-by-word entrance, with no perpetual animation.
const heroTitle=$("#hero-title");
if(!reduceMotion){
  heroTitle.querySelectorAll(".title-line").forEach((line,i)=>{
    line.animate([{transform:"translateY(24px)",opacity:0},{transform:"translateY(0)",opacity:1}],{duration:760,delay:120+i*130,easing:"cubic-bezier(.2,.8,.2,1)",fill:"both"});
  });
}

// Lucian #205: local spring wave across the headline, driven only by pointer input.
if(!reduceMotion&&matchMedia("(pointer:fine)").matches){
  const waveTarget=heroTitle.querySelector(".title-gradient > span");
  if(waveTarget){
    const label=waveTarget.textContent;
    waveTarget.setAttribute("aria-label",label);
    waveTarget.setAttribute("aria-hidden","true");
    waveTarget.replaceChildren(...Array.from(label,ch=>{
      const letter=document.createElement("span");letter.className="wave-letter";letter.textContent=ch===" "?"\\u00a0":ch;return letter;
    }));
    const letters=$(".wave-letter",waveTarget);
    let waveFrame=0,waveX=null;
    function applyWave(){
      waveFrame=0;
      letters.forEach(letter=>{
        const r=letter.getBoundingClientRect(),center=r.left+r.width/2;
        const distance=waveX===null?999:Math.abs(center-waveX);
        const lift=waveX===null?0:Math.max(0,1-distance/150)*-12;
        letter.style.transform="translate3d(0,"+lift.toFixed(2)+"px,0)";
      });
    }
    heroTitle.addEventListener("pointermove",e=>{waveX=e.clientX;if(!waveFrame)waveFrame=requestAnimationFrame(applyWave);},{passive:true});
    heroTitle.addEventListener("pointerleave",()=>{waveX=null;if(!waveFrame)waveFrame=requestAnimationFrame(applyWave);});
  }
}

// Lucian #208-inspired proximity dock: the focused item grows, neighbours respond subtly.
if(!reduceMotion&&matchMedia("(pointer:fine)").matches){
  const dock=$(".top-dock"),items=$(".dock-link",dock);
  dock.addEventListener("pointermove",e=>{
    items.forEach(item=>{
      const r=item.getBoundingClientRect(),d=Math.abs(e.clientX-(r.left+r.width/2));
      const influence=Math.max(0,1-d/170);
      item.style.transform="translateY("+(-influence*4).toFixed(1)+"px) scale("+(1+influence*.075).toFixed(3)+")";
    });
  });
  dock.addEventListener("pointerleave",()=>items.forEach(item=>item.style.transform=""));
}

// Navigation active state follows the visible section.
const navLinks=$$(".dock-link");
const navSections=navLinks.map(a=>$(a.getAttribute("href"))).filter(Boolean);
const navObserver=new IntersectionObserver(entries=>{
  const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];
  if(!visible)return;
  navLinks.forEach(a=>a.classList.toggle("is-active",a.getAttribute("href")==="#"+visible.target.id));
},{rootMargin:"-28% 0px -58% 0px",threshold:[0,.15,.35,.6]});
navSections.forEach(section=>navObserver.observe(section));

// Gentle pointer glow and magnetic CTA are desktop-only enhancements.
if(matchMedia("(pointer:fine)").matches&&!reduceMotion){
  document.body.classList.add("has-pointer");
  const glow=$(".cursor-glow");let pointerFrame=0,lastX=0,lastY=0;
  window.addEventListener("pointermove",e=>{
    lastX=e.clientX;lastY=e.clientY;
    if(!pointerFrame)pointerFrame=requestAnimationFrame(()=>{
      glow.style.left=lastX+"px";glow.style.top=lastY+"px";pointerFrame=0;
    });
  },{passive:true});
  $$(".magnetic").forEach(el=>{
    el.addEventListener("pointermove",e=>{
      const r=el.getBoundingClientRect(),x=(e.clientX-r.left-r.width/2)/r.width,y=(e.clientY-r.top-r.height/2)/r.height;
      el.style.transform="translate3d("+x*7+"px,"+y*5+"px,0)";
    });
    el.addEventListener("pointerleave",()=>el.style.transform="");
  });
}

// Lazy-load the one WebGL renderer only when the product viewport approaches.
let productScene=null;
const productMeta={
  book:{title:"The Origin Book",description:"Một cuốn art-book ba chiều tượng trưng cho tri thức, câu chuyện và những ý tưởng được lưu giữ qua từng lớp nội dung.",material:"Bìa vải · Giấy ép",form:"Editorial object",interaction:"Xoay · Quan sát",name:"THE ORIGIN BOOK",index:"01 / 04"},
  orb:{title:"The Core Orb",description:"Một lõi năng lượng trừu tượng đại diện cho điểm giao giữa tư duy, dữ liệu và các chiều không gian sáng tạo.",material:"Pha lê · Ánh sáng",form:"Spatial object",interaction:"Xoay · Phóng to",name:"THE CORE ORB",index:"02 / 04"},
  keyboard:{title:"The Key System",description:"Một hệ phím cơ học mô phỏng công cụ sáng tạo, nơi từng thao tác nhỏ góp phần hình thành cấu trúc lớn.",material:"Hợp kim · Keycaps",form:"Interactive device",interaction:"Xoay · Khám phá",name:"THE KEY SYSTEM",index:"03 / 04"},
  robot:{title:"The Studio Bot",description:"Một thực thể robot tối giản đại diện cho khả năng tự động hóa, trợ lý sáng tạo và sự phối hợp giữa con người với công cụ.",material:"Ceramic · Titanium",form:"Concept companion",interaction:"Xoay · Quan sát",name:"THE STUDIO BOT",index:"04 / 04"}
};
function selectProduct(key){
  const data=productMeta[key];if(!data)return;
  $$(".product-choice").forEach(b=>{
    const active=b.dataset.product===key;b.classList.toggle("is-active",active);b.setAttribute("aria-pressed",String(active));
  });
  $("#detail-index").textContent=data.index+" — OBJECT STUDY";
  $("#product-title").textContent=data.title;$("#product-description").textContent=data.description;
  $("#product-material").textContent=data.material;$("#product-form").textContent=data.form;$("#product-interaction").textContent=data.interaction;
  $("#stage-index").textContent=data.index;$("#stage-name").textContent=data.name;
  productScene?.setProduct(key);
}
$$(".product-choice").forEach(b=>b.addEventListener("click",()=>selectProduct(b.dataset.product)));
const stage=$("#product-stage");
const stageObserver=new IntersectionObserver(async entries=>{
  if(!entries[0].isIntersecting||productScene)return;
  stageObserver.disconnect();
  try{
    const mod=await import("./product-scene.js");
    productScene=await mod.mountProductScene({canvas:$("#product-canvas"),stage,onReady:()=>$("#stage-loading").hidden=true,onFallback:()=>{$("#stage-loading").hidden=true;$("#stage-fallback").hidden=false;}});
    productScene?.setProduct("book");
    const activityObserver=new IntersectionObserver(items=>productScene?.setVisible(items[0].isIntersecting&&!document.hidden),{threshold:.05});
    activityObserver.observe(stage);
  }catch(error){
    $("#stage-loading").hidden=true;$("#stage-fallback").hidden=false;
    console.warn("NEON 3D viewport fallback:",error);
  }
},{rootMargin:"260px 0px",threshold:.01});
stageObserver.observe(stage);

// Visibility and page lifecycle: release GPU work when the tab is hidden.
document.addEventListener("visibilitychange",()=>productScene?.setVisible(!document.hidden));
window.addEventListener("pagehide",()=>productScene?.dispose(),{once:true});

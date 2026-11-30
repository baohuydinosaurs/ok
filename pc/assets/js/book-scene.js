import * as THREE from "three";

const chapters=[
 {title:"TẦM NHÌN & CÂU CHUYỆN",en:"THE ORIGIN",subtitle:"Một ý tưởng. Vô hạn khả năng.",body:"NEON TRINER bắt đầu từ câu hỏi: điều gì xảy ra khi trí tưởng tượng có thể trở thành một thế giới để khám phá? Đây là nơi tư duy, công nghệ và nghệ thuật gặp nhau.",accent:"#c47d50",light:"#f5e7d9"},
 {title:"KỸ NGHỆ & KIẾN TRÚC",en:"THE STRUCTURE",subtitle:"Đằng sau vẻ đẹp là một hệ thống.",body:"Kiến trúc mô-đun, hiệu năng thích ứng và độ tin cậy tạo nền móng cho mọi trải nghiệm. Mỗi hiệu ứng phải có mục đích, mỗi chuyển động cần được tối ưu.",accent:"#527eaf",light:"#e3edf7"},
 {title:"CREATIVE STUDIO",en:"FORM & MOTION",subtitle:"Hình ảnh trở thành không gian.",body:"Đồ họa 2D, typography động, minh họa, mô phỏng và vật thể 3D kết hợp thành một ngôn ngữ thị giác có chiều sâu.",accent:"#9872ba",light:"#efe6f7"},
 {title:"THẾ GIỚI SẢN PHẨM 3D",en:"OBJECTS IN SPACE",subtitle:"Chạm vào ý tưởng.",body:"Khám phá vật thể ba chiều, quan sát vật liệu, ánh sáng và hình khối. Mỗi sản phẩm có câu chuyện, cấu trúc và không gian trình bày riêng.",accent:"#368c88",light:"#dff1ed"},
 {title:"NĂNG LỰC & HỆ SINH THÁI",en:"THE ECOSYSTEM",subtitle:"Một tầm nhìn. Nhiều năng lực.",body:"Thiết kế số, sản xuất hình ảnh, hệ thống phần mềm và xuất bản nội dung kết nối trong một trải nghiệm thống nhất.",accent:"#ad914c",light:"#f2eddc"},
 {title:"HƯỚNG ĐẾN VÔ HẠN",en:"BEYOND THE KNOWN",subtitle:"Trang cuối chỉ là điểm bắt đầu.",body:"Tiếp tục thử nghiệm, tinh chỉnh và chia sẻ những ý tưởng mới. NEON TRINER được tạo ra để phát triển cùng những khả năng chưa được khám phá.",accent:"#5f79bb",light:"#e4eafa"}
];
export async function mountBookScene({canvas,onReady=()=>{},onFallback=()=>{}}){
 let renderer,scene,camera,book,coverPivot,rightLeaf,raf=0,visible=true,disposed=false,opened=false,animating=false;
 let spread=0,selectedChapter=0,animationId=0,lastTime=0,targetY=-.12,targetX=-.05;
 const geometries=new Set(),materials=new Set(),textures=new Set(),pageCanvases=[];
 const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
 const ease=t=>1-Math.pow(1-t,4);
 const mat=(opts)=>{const m=new THREE.MeshPhysicalMaterial(opts);materials.add(m);return m;};
 const geo=(g)=>{geometries.add(g);return g;};
 function makePageCanvas(){const c=document.createElement("canvas");c.width=900;c.height=1200;pageCanvases.push(c);return c;}
 function drawPaper(side,index){
  const c=makePageCanvas(),ctx=c.getContext("2d"),chapter=chapters[index],left=side==="left";
  const bg=ctx.createLinearGradient(0,0,900,1200);bg.addColorStop(0,"#fffdf7");bg.addColorStop(.6,"#f6f1e7");bg.addColorStop(1,"#e9e1d4");
  ctx.fillStyle=bg;ctx.fillRect(0,0,900,1200);
  const edge=ctx.createLinearGradient(0,0,900,0);edge.addColorStop(0,left?"rgba(60,45,32,.09)":"rgba(60,45,32,.01)");edge.addColorStop(.5,"rgba(255,255,255,0)");edge.addColorStop(1,left?"rgba(255,255,255,0)":"rgba(60,45,32,.09)");ctx.fillStyle=edge;ctx.fillRect(0,0,900,1200);
  ctx.strokeStyle="rgba(70,65,55,.16)";ctx.lineWidth=2;ctx.strokeRect(38,38,824,1124);
  ctx.fillStyle="#77766f";ctx.font="500 20px sans-serif";ctx.letterSpacing="5px";ctx.fillText("NEON TRINER  /  AN INTERACTIVE BOOK",82,92);
  ctx.strokeStyle="rgba(70,65,55,.22)";ctx.beginPath();ctx.moveTo(82,120);ctx.lineTo(818,120);ctx.stroke();
  if(index===-1){
   ctx.fillStyle="#11151c";ctx.font="700 82px sans-serif";ctx.fillText("NEON",82,420);ctx.fillText("TRINER",82,520);
   ctx.fillStyle="#565b65";ctx.font="500 25px sans-serif";ctx.letterSpacing="8px";ctx.fillText("THE INFINITE REALITY PROJECT",88,590);
   ctx.fillStyle="#aab0ba";ctx.fillRect(82,650,730,2);
   ctx.fillStyle="#20242c";ctx.font="700 32px sans-serif";ctx.fillText("BAOHUY",82,740);
   ctx.fillStyle="#777";ctx.font="20px sans-serif";ctx.fillText("TÁC GIẢ  ·  CREATOR  ·  DEVELOPER",82,782);
   ctx.fillStyle="#999";ctx.font="18px sans-serif";ctx.fillText("ẤN BẢN SỐ 001  /  2026",82,1080);
  }else if(index===-2){
   ctx.fillStyle="#171a20";ctx.font="700 56px sans-serif";ctx.fillText("MỤC LỤC",82,230);
   ctx.fillStyle="#9a8b79";ctx.font="20px sans-serif";ctx.letterSpacing="5px";ctx.fillText("CHỌN MỘT CHƯƠNG ĐỂ KHÁM PHÁ",84,280);
   chapters.forEach((ch,i)=>{const y=390+i*112;ctx.fillStyle=ch.accent;ctx.fillRect(84,y-35,7,58);ctx.fillStyle="#20232a";ctx.font="700 27px sans-serif";ctx.fillText(String(i+1).padStart(2,"0")+"  "+ch.title,112,y);ctx.fillStyle="#85827b";ctx.font="17px sans-serif";ctx.fillText(ch.en,114,y+34);ctx.strokeStyle="rgba(70,65,55,.15)";ctx.beginPath();ctx.moveTo(112,y+55);ctx.lineTo(812,y+55);ctx.stroke();});
  }else{
   ctx.fillStyle=chapter.accent;ctx.fillRect(82,176,8,78);
   ctx.fillStyle="#858078";ctx.font="600 19px sans-serif";ctx.letterSpacing="5px";ctx.fillText("CHAPTER "+String(index+1).padStart(2,"0")+"  /  "+chapter.en,112,205);
   ctx.fillStyle="#171a20";ctx.font="700 48px sans-serif";
   const words=chapter.title.split(" ");let line="",y=330;
   for(const word of words){const test=line?line+" "+word:word;if(ctx.measureText(test).width>690){ctx.fillText(line,82,y);line=word;y+=62;}else line=test;}if(line)ctx.fillText(line,82,y);
   ctx.fillStyle=chapter.accent;ctx.font="italic 29px Georgia,serif";ctx.fillText(chapter.subtitle,84,y+88);
   ctx.fillStyle="#595a5d";ctx.font="25px sans-serif";ctx.letterSpacing="0px";
   const text=chapter.body,lines=[];let current="",max=680;
   for(const word of text.split(" ")){const test=current?current+" "+word:word;if(ctx.measureText(test).width>max){lines.push(current);current=word;}else current=test;}if(current)lines.push(current);
   lines.forEach((l,i)=>ctx.fillText(l,84,y+165+i*43));
   ctx.fillStyle=chapter.accent;ctx.globalAlpha=.16;ctx.beginPath();ctx.arc(665,850,155,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;
   ctx.strokeStyle=chapter.accent;ctx.globalAlpha=.5;ctx.lineWidth=3;ctx.beginPath();ctx.arc(665,850,115,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.arc(665,850,80,0,Math.PI*2);ctx.stroke();ctx.globalAlpha=1;
   ctx.fillStyle="#777";ctx.font="19px sans-serif";ctx.fillText("NEON TRINER  ·  BAOHUY",82,1090);
  }
  ctx.fillStyle="#777";ctx.font="18px sans-serif";ctx.textAlign=left?"left":"right";ctx.fillText(index>=0?String(index+1).padStart(2,"0"):"—",left?82:818,1135);ctx.textAlign="left";
  const texture=new THREE.CanvasTexture(c);texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=4;textures.add(texture);return texture;
 }
 function pageMaterial(texture){return mat({map:texture,color:0xffffff,roughness:.92,side:THREE.DoubleSide});}
 function updateSpreadTextures(next){
  spread=Math.max(0,Math.min(3,next));
  const leftIndex=spread===0?-1:(spread-1)*2;
  const rightIndex=spread===0?-2:(spread-1)*2+1;
  const leftTex=drawPaper("left",leftIndex),rightTex=drawPaper("right",rightIndex);
  leftPage.material.map?.dispose?.();leftPage.material.map=leftTex;leftPage.material.needsUpdate=true;
  rightPage.material.map?.dispose?.();rightPage.material.map=rightTex;rightPage.material.needsUpdate=true;
  return {leftIndex,rightIndex};
 }
 let leftPage,rightPage,bookBody;
 try{
  renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:"high-performance",stencil:false,depth:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.7));renderer.setSize(innerWidth,innerHeight,false);
  renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;
  scene=new THREE.Scene();scene.fog=new THREE.FogExp2(0x10141c,.025);
  camera=new THREE.PerspectiveCamera(34,innerWidth/innerHeight,.1,100);camera.position.set(0,.12,8.8);camera.lookAt(0,0,0);
  scene.add(new THREE.HemisphereLight(0xf3f4ff,0x252a37,2.25));
  const key=new THREE.DirectionalLight(0xfff1dc,4.3);key.position.set(-3,6,7);scene.add(key);
  const rim=new THREE.DirectionalLight(0xb7d9ff,3.6);rim.position.set(5,2,-5);scene.add(rim);
  const fill=new THREE.PointLight(0xe3d5ff,18,12);fill.position.set(-3,-2,3);scene.add(fill);
  book=new THREE.Group();scene.add(book);book.rotation.set(-.04,-.1,-.02);
  const black=mat({color:0x080a0d,metalness:.42,roughness:.3,clearcoat:1,clearcoatRoughness:.18});
  const leather=mat({color:0x11151c,metalness:.18,roughness:.64,clearcoat:.4});
  const paperEdge=mat({color:0xf4eee3,roughness:.96});
  bookBody=new THREE.Mesh(geo(new THREE.BoxGeometry(3.05,3.9,.26)),black);bookBody.position.set(0,0,-.24);book.add(bookBody);
  const paperBlock=new THREE.Mesh(geo(new THREE.BoxGeometry(2.94,3.78,.32)),paperEdge);paperBlock.position.set(0,0,-.025);book.add(paperBlock);
  const spine=new THREE.Mesh(geo(new THREE.BoxGeometry(.2,3.94,.5)),leather);spine.position.set(-1.52,0,.01);book.add(spine);
  for(let i=0;i<19;i++){const line=new THREE.Mesh(geo(new THREE.BoxGeometry(2.92,.008,.008)),mat({color:0xd4ccbe,roughness:1}));line.position.set(0,-1.7+i*.19,.145);book.add(line);}
  const leftGroup=new THREE.Group();leftGroup.position.set(-1.45,0,.18);book.add(leftGroup);
  leftPage=new THREE.Mesh(geo(new THREE.PlaneGeometry(1.43,3.72)),pageMaterial(drawPaper("left",-1)));leftPage.position.x=-.715;leftGroup.add(leftPage);
  rightLeaf=new THREE.Group();rightLeaf.position.set(0,0,.185);book.add(rightLeaf);
  rightPage=new THREE.Mesh(geo(new THREE.PlaneGeometry(1.43,3.72)),pageMaterial(drawPaper("right",-2)));rightPage.position.x=.715;rightLeaf.add(rightPage);
  const coverTexCanvas=document.createElement("canvas");coverTexCanvas.width=900;coverTexCanvas.height=1200;
  const cx=coverTexCanvas.getContext("2d"),cg=cx.createLinearGradient(0,0,900,1200);cg.addColorStop(0,"#242a33");cg.addColorStop(.45,"#090b0f");cg.addColorStop(1,"#020304");cx.fillStyle=cg;cx.fillRect(0,0,900,1200);
  cx.strokeStyle="#e9edf4";cx.lineWidth=3;cx.strokeRect(34,34,832,1132);cx.strokeStyle="rgba(255,255,255,.3)";cx.strokeRect(52,52,796,1096);
  cx.fillStyle="#e8edf5";cx.font="24px sans-serif";cx.fillText("AN INTERACTIVE DIGITAL BOOK",82,120);
  cx.fillStyle="#fff";cx.font="700 112px sans-serif";cx.fillText("NEON",82,510);cx.fillText("TRINER",82,640);
  cx.fillStyle="#c3cad5";cx.font="26px sans-serif";cx.fillText("THE INFINITE REALITY PROJECT",86,710);
  cx.strokeStyle="#cfd8e5";cx.beginPath();cx.moveTo(84,790);cx.lineTo(820,790);cx.stroke();
  cx.fillStyle="#fff";cx.font="700 38px sans-serif";cx.fillText("BAOHUY",84,900);
  const coverTex=new THREE.CanvasTexture(coverTexCanvas);coverTex.colorSpace=THREE.SRGBColorSpace;textures.add(coverTex);
  coverPivot=new THREE.Group();coverPivot.position.set(-1.52,0,.28);book.add(coverPivot);
  const cover=new THREE.Mesh(geo(new THREE.BoxGeometry(3.02,3.9,.14)),black);cover.position.x=1.51;coverPivot.add(cover);
  const coverFace=new THREE.Mesh(geo(new THREE.PlaneGeometry(2.98,3.86)),mat({map:coverTex,metalness:.2,roughness:.34,clearcoat:1,side:THREE.FrontSide}));coverFace.position.set(1.51,0,.075);coverPivot.add(coverFace);
  const insideCover=new THREE.Mesh(geo(new THREE.PlaneGeometry(2.96,3.84)),mat({color:0x171b22,roughness:.75,side:THREE.DoubleSide}));insideCover.position.set(1.51,0,-.075);insideCover.rotation.y=Math.PI;coverPivot.add(insideCover);
  const silver=mat({color:0xe6edf8,metalness:.88,roughness:.2,emissive:0x4b5668,emissiveIntensity:.15});
  for(const y of [-1.94,1.94]){const e=new THREE.Mesh(geo(new THREE.BoxGeometry(3.02,.018,.15)),silver);e.position.set(1.51,y,0);coverPivot.add(e);}
  const orbitMat=new THREE.MeshBasicMaterial({color:0xcbd9ef,transparent:true,opacity:.2});materials.add(orbitMat);
  for(let i=0;i<3;i++){const ring=new THREE.Mesh(geo(new THREE.TorusGeometry(2.85+i*.3,.004,4,144)),orbitMat);ring.rotation.set(.9+i*.22,.35+i*.4,.2);ring.position.z=-1.8-i*.3;scene.add(ring);}
  const starGeo=geo(new THREE.BufferGeometry()),count=120,positions=new Float32Array(count*3);
  for(let i=0;i<count;i++){positions[i*3]=(Math.random()-.5)*15;positions[i*3+1]=(Math.random()-.5)*9;positions[i*3+2]=-2-Math.random()*10;}
  starGeo.setAttribute("position",new THREE.BufferAttribute(positions,3));const stars=new THREE.Points(starGeo,new THREE.PointsMaterial({color:0xe9eff8,size:.016,transparent:true,opacity:.55}));scene.add(stars);
  onReady();
 }catch(error){console.error("Book scene init failed",error);onFallback();return null;}

 function tween(update,duration=900){
  const id=++animationId,start=performance.now();
  return new Promise(resolve=>{const step=now=>{if(disposed||id!==animationId){resolve();return;}const t=Math.min(1,(now-start)/Math.max(1,duration));update(ease(t));if(t<1)requestAnimationFrame(step);else resolve();};requestAnimationFrame(step);});
 }
 async function openBook(){if(opened||animating)return;animating=true;opened=true;await tween(t=>{coverPivot.rotation.y=-Math.PI*.97*t;camera.position.z=8.8-.55*t;camera.lookAt(0,0,0);},reduced?1:1450);animating=false;}
 async function flipTo(next){
  if(!opened||animating)return;next=Math.max(0,Math.min(3,next));if(next===spread)return;
  animating=true;const direction=next>spread?1:-1;const from=spread,to=next;
  // Each leaf turns around the spine; the printed surface changes only after it crosses the centre.
  await tween(t=>{rightLeaf.rotation.y=-Math.PI*t*direction;rightLeaf.position.z=.185+Math.sin(t*Math.PI)*.13;rightLeaf.position.y=Math.sin(t*Math.PI)*.045;},reduced?1:920);
  rightLeaf.rotation.y=0;rightLeaf.position.set(0,0,.185);updateSpreadTextures(to);spread=to;
  rightLeaf.rotation.y=direction*Math.PI;
  await tween(t=>{rightLeaf.rotation.y=direction*Math.PI*(1-t);},reduced?1:620);
  rightLeaf.rotation.y=0;rightLeaf.position.set(0,0,.185);animating=false;return spread;
 }
 function setSelectedChapter(index){selectedChapter=Math.max(0,Math.min(5,index));return selectedChapter;}
 async function zoomToChapter(){if(!opened)return;await tween(t=>{camera.position.z=8.25-3.25*t;camera.position.y=.12-.16*t;camera.position.x=.0+.15*t;camera.lookAt(.1*t,0,0);},reduced?1:1100);}
 async function returnToBook(){await tween(t=>{camera.position.z=5.0+3.25*t;camera.position.y=-.04+.16*t;camera.position.x=.15-.15*t;camera.lookAt(0,0,0);},reduced?1:900);}
 function resize(){if(disposed||!renderer)return;const w=Math.max(1,innerWidth),h=Math.max(1,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.7));renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
 const ro=new ResizeObserver(resize);ro.observe(document.documentElement);
 function render(now){raf=0;if(disposed||!visible||document.hidden)return;const dt=Math.min(.04,(now-lastTime||16.7)/1000);lastTime=now;if(!opened&&!reduced){book.rotation.y+=(targetY-book.rotation.y)*Math.min(1,dt*3);book.rotation.x+=(targetX-book.rotation.x)*Math.min(1,dt*3);book.position.y=Math.sin(now*.0006)*.025;}renderer.render(scene,camera);raf=requestAnimationFrame(render);}
 function start(){if(!raf&&!disposed&&visible&&!document.hidden)raf=requestAnimationFrame(render);}function stop(){if(raf){cancelAnimationFrame(raf);raf=0;}}
 function pointer(e){if(opened||!matchMedia("(pointer:fine)").matches)return;targetY=-.1+(e.clientX/innerWidth-.5)*.15;targetX=-.05-(e.clientY/innerHeight-.5)*.08;}
 window.addEventListener("pointermove",pointer,{passive:true});window.addEventListener("resize",resize,{passive:true});resize();start();
 return{openBook,flipTo,setSelectedChapter,zoomToChapter,returnToBook,setVisible(v){visible=!!v;if(visible)start();else stop();},dispose(){if(disposed)return;disposed=true;stop();animationId++;ro.disconnect();window.removeEventListener("pointermove",pointer);window.removeEventListener("resize",resize);geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());renderer?.dispose();}};
}

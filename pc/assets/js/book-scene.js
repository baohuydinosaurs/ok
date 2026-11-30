import * as THREE from "three";

export async function mountBookScene({canvas,onReady=()=>{},onFallback=()=>{}}){
 let renderer,scene,camera,book,coverPivot,raf=0,visible=true,disposed=false,opened=false;
 let lastTime=0,rotationY=-.12,rotationX=-.06,targetY=-.12,targetX=-.06;
 const geometrySet=new Set(),materialSet=new Set(),textureSet=new Set();
 const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
 const ease=t=>1-Math.pow(1-t,4);
 const addMesh=(geometry,material,parent)=>{geometrySet.add(geometry);const m=new THREE.Mesh(geometry,material);parent.add(m);return m;};
 function createCoverTexture(){
  const c=document.createElement("canvas");c.width=1024;c.height=1400;
  const ctx=c.getContext("2d");
  const g=ctx.createLinearGradient(0,0,1024,1400);g.addColorStop(0,"#242a33");g.addColorStop(.42,"#090b0f");g.addColorStop(1,"#020304");
  ctx.fillStyle=g;ctx.fillRect(0,0,1024,1400);
  const glow=ctx.createRadialGradient(480,430,20,510,620,780);glow.addColorStop(0,"rgba(255,255,255,.12)");glow.addColorStop(1,"rgba(255,255,255,0)");
  ctx.fillStyle=glow;ctx.fillRect(0,0,1024,1400);
  ctx.strokeStyle="rgba(255,255,255,.9)";ctx.lineWidth=3;ctx.strokeRect(38,38,948,1324);
  ctx.strokeStyle="rgba(255,255,255,.3)";ctx.lineWidth=1;ctx.strokeRect(54,54,916,1292);
  ctx.fillStyle="#e9edf3";ctx.font="500 28px sans-serif";ctx.letterSpacing="12px";ctx.fillText("AN INTERACTIVE DIGITAL BOOK",92,130);
  ctx.fillStyle="#fff";ctx.font="700 106px sans-serif";ctx.letterSpacing="4px";ctx.fillText("NEON",92,590);ctx.fillText("TRINER",92,710);
  ctx.fillStyle="rgba(255,255,255,.72)";ctx.font="400 25px sans-serif";ctx.letterSpacing="7px";ctx.fillText("THE INFINITE REALITY PROJECT",98,780);
  ctx.strokeStyle="rgba(255,255,255,.75)";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(98,880);ctx.lineTo(925,880);ctx.stroke();
  ctx.fillStyle="#fff";ctx.font="600 34px sans-serif";ctx.letterSpacing="8px";ctx.fillText("BAOHUY",98,1000);
  ctx.fillStyle="rgba(255,255,255,.55)";ctx.font="400 20px sans-serif";ctx.letterSpacing="5px";ctx.fillText("AUTHOR · CREATOR · DEVELOPER",98,1050);
  ctx.fillStyle="rgba(255,255,255,.65)";ctx.font="400 18px sans-serif";ctx.letterSpacing="4px";ctx.fillText("MMXXVI   /   Nº 001",98,1270);
  const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;textureSet.add(tex);return tex;
 }
 try{
  renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:"high-performance",stencil:false,depth:true});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.8));
  renderer.setSize(innerWidth,innerHeight,false);renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.22;
  scene=new THREE.Scene();scene.fog=new THREE.FogExp2(0x050608,.035);
  camera=new THREE.PerspectiveCamera(33,innerWidth/innerHeight,.1,100);camera.position.set(0,.1,8.1);camera.lookAt(0,0,0);
  scene.add(new THREE.HemisphereLight(0xdce7f8,0x10131a,2.1));
  const key=new THREE.DirectionalLight(0xffffff,4.2);key.position.set(-3,6,7);scene.add(key);
  const edge=new THREE.DirectionalLight(0xb9d4ff,3.2);edge.position.set(5,1,-5);scene.add(edge);
  const rim=new THREE.PointLight(0xffffff,24,12);rim.position.set(-3,1,3);scene.add(rim);
  const low=new THREE.PointLight(0x9baed0,12,10);low.position.set(2,-3,2);scene.add(low);

  book=new THREE.Group();scene.add(book);book.position.set(0,.02,0);book.rotation.set(-.055,-.12,-.025);
  const black=new THREE.MeshPhysicalMaterial({color:0x080a0d,metalness:.48,roughness:.27,clearcoat:1,clearcoatRoughness:.2});
  const leather=new THREE.MeshPhysicalMaterial({color:0x11151c,metalness:.2,roughness:.62,clearcoat:.5});
  const paper=new THREE.MeshStandardMaterial({color:0xf5f5f1,roughness:.94});
  const pageEdge=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.78});
  const silver=new THREE.MeshStandardMaterial({color:0xe7edf6,metalness:.88,roughness:.2,emissive:0x414d5f,emissiveIntensity:.18});
  const back=addMesh(new THREE.BoxGeometry(2.92,3.82,.14),black,book);back.position.set(0,0,-.27);
  const pageBlock=addMesh(new THREE.BoxGeometry(2.82,3.72,.38),paper,book);pageBlock.position.set(.025,0,-.035);
  const pageTop=addMesh(new THREE.BoxGeometry(2.76,.025,.34),pageEdge,book);pageTop.position.set(.02,1.875,-.035);
  const pageBottom=addMesh(new THREE.BoxGeometry(2.76,.025,.34),pageEdge,book);pageBottom.position.set(.02,-1.875,-.035);
  for(let i=0;i<15;i++){
   const line=addMesh(new THREE.BoxGeometry(2.8,.008,.008),silver,book);line.position.set(.02,-1.55+i*.22,.17);
  }
  const spine=addMesh(new THREE.BoxGeometry(.18,3.85,.52),leather,book);spine.position.set(-1.43,0,-.02);
  const spineHighlight=addMesh(new THREE.BoxGeometry(.018,3.78,.015),silver,book);spineHighlight.position.set(-1.515,0,.245);

  coverPivot=new THREE.Group();coverPivot.position.set(-1.42,0,.22);book.add(coverPivot);
  const front=addMesh(new THREE.BoxGeometry(2.86,3.82,.15),black,coverPivot);front.position.set(1.43,0,0);
  const coverTexture=createCoverTexture();
  const faceMaterial=new THREE.MeshPhysicalMaterial({map:coverTexture,metalness:.25,roughness:.32,clearcoat:1,clearcoatRoughness:.18});
  const face=addMesh(new THREE.PlaneGeometry(2.82,3.78),faceMaterial,coverPivot);face.position.set(1.43,0,.078);
  const innerFace=addMesh(new THREE.PlaneGeometry(2.78,3.74),new THREE.MeshStandardMaterial({color:0x10141b,roughness:.8}),coverPivot);innerFace.position.set(1.43,0,-.078);innerFace.rotation.y=Math.PI;
  const edgeTop=addMesh(new THREE.BoxGeometry(2.84,.018,.17),silver,coverPivot);edgeTop.position.set(1.43,1.91,.005);
  const edgeBottom=addMesh(new THREE.BoxGeometry(2.84,.018,.17),silver,coverPivot);edgeBottom.position.set(1.43,-1.91,.005);
  const edgeRight=addMesh(new THREE.BoxGeometry(.018,3.8,.17),silver,coverPivot);edgeRight.position.set(2.86,0,.005);

  // Fine luminous orbital arcs and a sparse star field add depth without a heavy post-processing stack.
  const orbitMat=new THREE.MeshBasicMaterial({color:0xb8c9e4,transparent:true,opacity:.22});
  for(let i=0;i<3;i++){
   const ring=addMesh(new THREE.TorusGeometry(2.7+i*.28,.004,4,150),orbitMat,scene);
   ring.rotation.set(.9+i*.24,.35+i*.4,.18);ring.position.z=-1.8-i*.3;
  }
  const count=160,positions=new Float32Array(count*3);
  for(let i=0;i<count;i++){positions[i*3]=(Math.random()-.5)*16;positions[i*3+1]=(Math.random()-.5)*10;positions[i*3+2]=-2-Math.random()*12;}
  const starsGeo=new THREE.BufferGeometry();starsGeo.setAttribute("position",new THREE.BufferAttribute(positions,3));geometrySet.add(starsGeo);
  const stars=new THREE.Points(starsGeo,new THREE.PointsMaterial({color:0xe8effa,size:.018,transparent:true,opacity:.7,sizeAttenuation:true}));scene.add(stars);
  onReady();
 }catch(error){console.warn("NEON TRINER 3D book initialization failed",error);onFallback();return null;}

 let animationToken=0;
 function tween(update,duration=900){
  const token=++animationToken,start=performance.now();
  return new Promise(resolve=>{
   const step=now=>{
    if(disposed||token!==animationToken){resolve();return;}
    const t=Math.min(1,(now-start)/Math.max(1,duration));update(ease(t));
    if(t<1)requestAnimationFrame(step);else resolve();
   };requestAnimationFrame(step);
  });
 }
 async function openBook(){
  if(opened)return;opened=true;
  await tween(t=>{coverPivot.rotation.y=-Math.PI*.97*t;camera.position.z=8.1-1.15*t;camera.position.x=.18*t;camera.lookAt(.05*t,0,0);},reduceMotion?1:1350);
 }
 function zoomToPage(index){
  if(!opened)return;
  const targetZ=4.7-Math.min(index,6)*.035;
  const targetX=.1+Math.min(index,6)*.025;
  return tween(t=>{camera.position.z=6.95+(targetZ-6.95)*t;camera.position.x=targetX*t;camera.position.y=.08*Math.sin(t*Math.PI);camera.lookAt(targetX*.4,0,0);},reduceMotion?1:850);
 }
 function resize(){if(disposed||!renderer)return;const w=Math.max(1,innerWidth),h=Math.max(1,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.8));renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
 const resizeObserver=new ResizeObserver(resize);resizeObserver.observe(document.documentElement);
 function render(now){
  raf=0;if(disposed||!visible||document.hidden)return;
  const dt=Math.min(.04,(now-lastTime||16.7)/1000);lastTime=now;
  if(!opened&&!reduced){targetY=-.12+Math.sin(now*.00022)*.045;targetX=-.055+Math.sin(now*.00017)*.018;}
  book.rotation.y+=(targetY-book.rotation.y)*Math.min(1,dt*3.2);
  book.rotation.x+=(targetX-book.rotation.x)*Math.min(1,dt*3.2);
  if(!reduced&&!opened)book.position.y=.02+Math.sin(now*.00065)*.035;
  renderer.render(scene,camera);raf=requestAnimationFrame(render);
 }
 function start(){if(!raf&&!disposed&&visible&&!document.hidden)raf=requestAnimationFrame(render);}
 function stop(){if(raf){cancelAnimationFrame(raf);raf=0;}}
 function pointerMove(e){if(opened||!matchMedia("(pointer:fine)").matches)return;const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;targetY=-.12+x*.18;targetX=-.055-y*.1;}
 window.addEventListener("pointermove",pointerMove,{passive:true});window.addEventListener("resize",resize,{passive:true});
 resize();start();
 return{
  openBook,zoomToPage,
  setVisible(value){visible=!!value;if(visible)start();else stop();},
  dispose(){if(disposed)return;disposed=true;stop();animationToken++;resizeObserver.disconnect();window.removeEventListener("pointermove",pointerMove);window.removeEventListener("resize",resize);geometrySet.forEach(g=>g.dispose());const allMaterials=new Set();scene?.traverse(object=>{if(object.material){if(Array.isArray(object.material))object.material.forEach(m=>allMaterials.add(m));else allMaterials.add(object.material);}});allMaterials.forEach(m=>m.dispose());textureSet.forEach(t=>t.dispose());renderer?.dispose();}
 };
}

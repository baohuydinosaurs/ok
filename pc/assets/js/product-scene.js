// NEON TRINER · single-context procedural Three.js showcase
// ThreeUI-inspired direction: Ashen Press tactile book, Complete Shelf object presentation.
// Models are original procedural geometry; no third-party model files are embedded.
import * as THREE from "three";

export async function mountProductScene({canvas,stage,onReady=()=>{},onFallback=()=>{}}){
  if(!canvas||!stage)return null;
  let renderer,scene,camera,root,raf=0,visible=true,disposed=false,ready=false;
  let lastFrame=0,dragging=false,lastX=0,lastY=0,targetX=-.12,targetY=.28,zoom=6.2;
  const groups={};
  const geometries=new Set(),materials=new Set(),textures=new Set();
  const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;

  function material(options){
    const m=new THREE.MeshStandardMaterial(options);materials.add(m);return m;
  }
  function mesh(geometry,mat,parent){
    geometries.add(geometry);const m=new THREE.Mesh(geometry,mat);parent.add(m);return m;
  }
  function canvasTexture(title,subtitle,colorA,colorB){
    const c=document.createElement("canvas");c.width=512;c.height=700;
    const ctx=c.getContext("2d");
    const g=ctx.createLinearGradient(0,0,512,700);g.addColorStop(0,colorA);g.addColorStop(.56,colorB);g.addColorStop(1,"#101a30");
    ctx.fillStyle=g;ctx.fillRect(0,0,512,700);
    const glow=ctx.createRadialGradient(180,190,5,250,280,300);glow.addColorStop(0,"rgba(255,255,255,.5)");glow.addColorStop(1,"rgba(255,255,255,0)");
    ctx.fillStyle=glow;ctx.fillRect(0,0,512,700);
    ctx.strokeStyle="rgba(255,255,255,.42)";ctx.lineWidth=2;ctx.strokeRect(25,25,462,650);
    ctx.fillStyle="rgba(255,255,255,.8)";ctx.font="700 22px sans-serif";ctx.fillText("NEON TRINER / ARCHIVE",48,76);
    ctx.fillStyle="#fff";ctx.font="700 68px sans-serif";ctx.fillText(title,48,330);
    ctx.font="500 22px sans-serif";ctx.fillStyle="rgba(255,255,255,.78)";ctx.fillText(subtitle,50,378);
    ctx.beginPath();ctx.arc(365,520,88,0,Math.PI*2);ctx.strokeStyle="rgba(255,255,255,.6)";ctx.lineWidth=3;ctx.stroke();
    ctx.beginPath();ctx.arc(365,520,120,-.7,2.6);ctx.strokeStyle="rgba(255,255,255,.24)";ctx.lineWidth=2;ctx.stroke();
    const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;textures.add(tex);return tex;
  }
  try{
    renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:"high-performance",stencil:false,depth:true});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
    renderer.setSize(stage.clientWidth,stage.clientHeight,false);
    renderer.outputColorSpace=THREE.SRGBColorSpace;
    renderer.toneMapping=THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure=1.18;
    scene=new THREE.Scene();
    scene.background=new THREE.Color(0x0d1323);
    scene.fog=new THREE.Fog(0x0d1323,9,18);
    camera=new THREE.PerspectiveCamera(34,stage.clientWidth/Math.max(1,stage.clientHeight),.1,60);
    camera.position.set(0,.45,zoom);
    scene.add(new THREE.HemisphereLight(0xbecaff,0x11172b,2.0));
    const key=new THREE.DirectionalLight(0xffe4f5,3.2);key.position.set(-4,6,5);scene.add(key);
    const rim=new THREE.PointLight(0x72dff0,26,12);rim.position.set(4,2,-2);scene.add(rim);
    const fill=new THREE.PointLight(0xa78bfa,18,10);fill.position.set(-4,-1,3);scene.add(fill);
    root=new THREE.Group();scene.add(root);

    // Stage pedestal and restrained orbital details.
    const pedestalMat=material({color:0x18243a,metalness:.72,roughness:.3});
    const pedestal=mesh(new THREE.CylinderGeometry(1.55,1.68,.16,64),pedestalMat,root);pedestal.position.y=-1.95;
    const rimMat=material({color:0x8d83e8,metalness:.8,roughness:.25,emissive:0x211b50,emissiveIntensity:.6});
    const pedestalRim=mesh(new THREE.TorusGeometry(1.56,.018,8,80),rimMat,root);pedestalRim.rotation.x=Math.PI/2;pedestalRim.position.y=-1.86;
    const orbitMat=material({color:0x88e8ef,metalness:.55,roughness:.3,transparent:true,opacity:.62});
    const orbit=mesh(new THREE.TorusGeometry(2.0,.009,6,96),orbitMat,root);orbit.rotation.set(1.08,.2,.38);orbit.position.y=.05;

    // 01: clothbound art-book, built from low-cost boxes and one generated cover texture.
    const book=new THREE.Group();groups.book=book;root.add(book);
    const pagesMat=material({color:0xe9dfcc,roughness:.88});
    const coverMat=material({color:0x8172bb,metalness:.12,roughness:.48});
    const spineMat=material({color:0x302b52,roughness:.65});
    const pages=mesh(new THREE.BoxGeometry(2.26,3.12,.26),pagesMat,book);pages.position.z=0;
    const back=mesh(new THREE.BoxGeometry(2.42,3.28,.12),coverMat,book);back.position.z=-.2;
    const front=mesh(new THREE.BoxGeometry(2.42,3.28,.12),coverMat,book);front.position.z=.2;
    const spine=mesh(new THREE.BoxGeometry(.16,3.28,.42),spineMat,book);spine.position.x=-1.28;
    const coverTex=canvasTexture("ORIGIN","FROM NOTHING TO INFINITY","#b889d8","#425b91");
    const coverFaceMat=material({color:0xffffff,map:coverTex,roughness:.72});
    const coverFace=mesh(new THREE.PlaneGeometry(2.34,3.2),coverFaceMat,book);coverFace.position.set(0,0,.262);
    const pageLinesMat=material({color:0xc5bba9,roughness:1});
    for(let i=0;i<5;i++){
      const line=mesh(new THREE.BoxGeometry(2.12,.012,.008),pageLinesMat,book);line.position.set(.02,-1.2+i*.06,.137);
    }
    book.position.y=.03;book.rotation.set(-.12,-.28,-.04);

    // 02: core orb with a wire shell and two elliptical rings.
    const orbGroup=new THREE.Group();groups.orb=orbGroup;root.add(orbGroup);
    const orbMat=material({color:0x9388ff,metalness:.62,roughness:.18,emissive:0x2b1e76,emissiveIntensity:.65});
    const orb=mesh(new THREE.IcosahedronGeometry(1.28,4),orbMat,orbGroup);
    const wireMat=material({color:0xa4efff,wireframe:true,transparent:true,opacity:.22,metalness:.2,roughness:.3});
    mesh(new THREE.IcosahedronGeometry(1.36,2),wireMat,orbGroup);
    const ringMat=material({color:0xffa9d6,metalness:.65,roughness:.25,emissive:0x4b1b52,emissiveIntensity:.5});
    const ring1=mesh(new THREE.TorusGeometry(1.75,.022,8,96),ringMat,orbGroup);ring1.rotation.set(1.08,.15,.25);
    const ring2=mesh(new THREE.TorusGeometry(1.55,.012,6,96),orbitMat,orbGroup);ring2.rotation.set(.38,.7,.8);
    orbGroup.position.y=.12;

    // 03: compact mechanical keyboard, all keycaps share geometry/material.
    const keyboard=new THREE.Group();groups.keyboard=keyboard;root.add(keyboard);
    const baseMat=material({color:0x242c46,metalness:.7,roughness:.32});
    const keyMat=material({color:0xb5a8e8,metalness:.18,roughness:.35});
    const keyAlt=material({color:0x75cbd1,metalness:.25,roughness:.34});
    const base=mesh(new THREE.BoxGeometry(3.7,.3,1.55),baseMat,keyboard);base.position.y=-.2;
    const plate=mesh(new THREE.BoxGeometry(3.58,.06,1.42),material({color:0x111a2b,metalness:.45,roughness:.45}),keyboard);plate.position.y=-.015;
    const keyGeo=new THREE.BoxGeometry(.245,.13,.245);
    for(let row=0;row<4;row++)for(let col=0;col<13;col++){
      const k=mesh(keyGeo,(row+col)%7===0?keyAlt:keyMat,keyboard);
      k.position.set(-1.53+col*.255,.09, -.55+row*.34);
    }
    const space=mesh(new THREE.BoxGeometry(1.0,.13,.245),keyAlt,keyboard);space.position.set(-.05,.09,.79);
    keyboard.rotation.x=-.15;keyboard.rotation.y=-.25;keyboard.position.y=-.25;

    // 04: original friendly studio robot concept.
    const robot=new THREE.Group();groups.robot=robot;root.add(robot);
    const ceramic=material({color:0xc5d4e8,metalness:.28,roughness:.28});
    const dark=material({color:0x273651,metalness:.62,roughness:.28});
    const eye=material({color:0x8ff5e3,emissive:0x32cdbd,emissiveIntensity:2.2,roughness:.2});
    const body=mesh(new THREE.SphereGeometry(.82,32,24),ceramic,robot);body.scale.set(1,1.08,.72);body.position.y=-.55;
    const chest=mesh(new THREE.BoxGeometry(.9,.7,.18),dark,robot);chest.position.set(0,-.52,.58);
    const head=mesh(new THREE.SphereGeometry(.78,32,24),ceramic,robot);head.scale.set(1.1,.88,.8);head.position.y=.75;
    const visor=mesh(new THREE.BoxGeometry(1.08,.34,.16),dark,robot);visor.position.set(0,.77,.65);
    for(const x of [-.25,.25]){const e=mesh(new THREE.SphereGeometry(.075,16,12),eye,robot);e.position.set(x,.78,.76);}
    for(const x of [-.94,.94]){const arm=mesh(new THREE.CapsuleGeometry(.13,.72,4,10),ceramic,robot);arm.position.set(x,-.55,.02);arm.rotation.z=x<0?-.22:.22;}
    const antenna=mesh(new THREE.CylinderGeometry(.025,.035,.35,12),dark,robot);antenna.position.set(0,1.65,0);
    const antennaDot=mesh(new THREE.SphereGeometry(.09,16,12),eye,robot);antennaDot.position.y=1.85;
    robot.position.y=-.05;robot.rotation.y=-.3;

    for(const [key,g] of Object.entries(groups))g.visible=key==="book";
    onReady();ready=true;
  }catch(error){
    console.warn("Three.js scene unavailable",error);
    onFallback();return null;
  }

  function resize(){
    if(disposed||!renderer)return;
    const w=Math.max(1,stage.clientWidth),h=Math.max(1,stage.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
    renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();
  }
  const resizeObserver=new ResizeObserver(resize);resizeObserver.observe(stage);
  function render(now){
    raf=0;if(disposed||!visible||document.hidden)return;
    if(now-lastFrame<15.5){raf=requestAnimationFrame(render);return;}
    const dt=Math.min(.04,(now-lastFrame||16.7)/1000);lastFrame=now;
    root.rotation.y+=(targetY-root.rotation.y)*Math.min(1,dt*5);
    root.rotation.x+=(targetX-root.rotation.x)*Math.min(1,dt*5);
    if(!dragging&&!reduced){
      const t=now*.00018;
      const active=Object.keys(groups).find(k=>groups[k].visible);
      if(active==="book")groups.book.rotation.y+=dt*.12;
      if(active==="orb"){groups.orb.rotation.y+=dt*.16;groups.orb.rotation.x+=dt*.035;}
      if(active==="keyboard")groups.keyboard.rotation.y+=dt*.08;
      if(active==="robot"){groups.robot.rotation.y+=dt*.11;groups.robot.position.y=-.05+Math.sin(t*2)*.045;}
    }
    camera.position.z+=(zoom-camera.position.z)*Math.min(1,dt*4);
    renderer.render(scene,camera);
    raf=requestAnimationFrame(render);
  }
  function start(){if(!raf&&!disposed&&visible&&!document.hidden)raf=requestAnimationFrame(render);}
  function stop(){if(raf){cancelAnimationFrame(raf);raf=0;}}
  function setProduct(key){
    if(!groups[key])return;
    Object.entries(groups).forEach(([k,g])=>g.visible=k===key);
    root.rotation.set(-.08,targetY,0);
    start();
  }
  function pointerDown(e){
    if(e.button!==undefined&&e.button!==0)return;
    dragging=true;lastX=e.clientX;lastY=e.clientY;canvas.setPointerCapture?.(e.pointerId);
  }
  function pointerMove(e){
    if(!dragging)return;
    const dx=e.clientX-lastX,dy=e.clientY-lastY;lastX=e.clientX;lastY=e.clientY;
    targetY+=dx*.006;targetX=Math.max(-.65,Math.min(.65,targetX+dy*.004));
  }
  function pointerUp(){dragging=false;}
  function wheel(e){e.preventDefault();zoom=Math.max(4.2,Math.min(8.5,zoom+Math.sign(e.deltaY)*.28));}
  canvas.addEventListener("pointerdown",pointerDown);
  canvas.addEventListener("pointermove",pointerMove);
  canvas.addEventListener("pointerup",pointerUp);
  canvas.addEventListener("pointercancel",pointerUp);
  canvas.addEventListener("wheel",wheel,{passive:false});
  canvas.addEventListener("webglcontextlost",e=>{e.preventDefault();stop();onFallback();},{once:true});
  resize();setProduct("book");start();
  return{
    setProduct,
    setVisible(value){visible=!!value;if(visible)start();else stop();},
    dispose(){
      if(disposed)return;disposed=true;stop();resizeObserver.disconnect();
      canvas.removeEventListener("pointerdown",pointerDown);canvas.removeEventListener("pointermove",pointerMove);
      canvas.removeEventListener("pointerup",pointerUp);canvas.removeEventListener("pointercancel",pointerUp);
      canvas.removeEventListener("wheel",wheel);
      geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());
      renderer?.dispose();
    }
  };
}

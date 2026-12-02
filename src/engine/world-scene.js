import * as THREE from 'three';

const SHAPES=[
  () => new THREE.IcosahedronGeometry(1.05,2),
  () => new THREE.TorusKnotGeometry(.72,.22,120,16,2,3),
  () => new THREE.DodecahedronGeometry(1.05,0),
  () => new THREE.OctahedronGeometry(1.12,1),
  () => new THREE.TorusGeometry(.82,.28,18,96),
  () => new THREE.ConeGeometry(.9,1.8,7,3),
  () => new THREE.CylinderGeometry(.72,.95,1.55,9,3),
  () => new THREE.SphereGeometry(1,36,24),
  () => new THREE.TetrahedronGeometry(1.15,1),
  () => new THREE.TorusGeometry(.82,.12,10,72),
  () => new THREE.IcosahedronGeometry(1.05,1)
];

export function mountWorldScene(host,chapter,onRender,profile={dpr:1.2,particles:90,exposure:1.08}){
  const canvas=document.createElement('canvas');
  host.tabIndex=0;host.setAttribute('role','group');host.setAttribute('aria-label','Interactive 3D model of '+chapter.title+'. Use arrow keys to rotate and plus or minus to zoom.');
  canvas.className='world-3d-canvas';
  canvas.setAttribute('aria-label',chapter.title+' interactive 3D model');
  host.append(canvas);
  let renderer;
  try{
    renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:false,powerPreference:'low-power',stencil:false});
  }catch(error){
    host.classList.add('world-3d-unavailable');
    host.insertAdjacentHTML('beforeend','<p class="world-3d-fallback">3D preview is unavailable in this browser. The field guide remains available.</p>');
    canvas.remove();
    return ()=>{};
  }
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(34,1,.1,40);
  camera.position.set(0,.15,4.5);
  const geometry=SHAPES[(chapter.id-1)%SHAPES.length]();
  geometry.scale(1+(chapter.id%5)*.035,1+(chapter.id%7)*.022,1+(chapter.id%3)*.045);
  const material=new THREE.MeshPhysicalMaterial({color:chapter.accent,metalness:.58,roughness:.24,clearcoat:.9,clearcoatRoughness:.16,emissive:chapter.accent,emissiveIntensity:.09});
  const model=new THREE.Mesh(geometry,material);
  model.rotation.set((chapter.id%7)*.11,(chapter.id%11)*.17,(chapter.id%5)*.09);
  scene.add(model);
  const edgeGeometry=new THREE.EdgesGeometry(geometry,28);
  const edgeMaterial=new THREE.LineBasicMaterial({color:'#e8fffb',transparent:true,opacity:.26});
  const edges=new THREE.LineSegments(edgeGeometry,edgeMaterial);
  model.add(edges);
  const ringMaterial=new THREE.MeshBasicMaterial({color:chapter.accent,transparent:true,opacity:.5});
  const ring=new THREE.Mesh(new THREE.TorusGeometry(1.42,.008,6,100),ringMaterial);
  ring.rotation.set(.55+(chapter.id%5)*.17,.25+(chapter.id%7)*.11,.2+(chapter.id%3)*.16);
  scene.add(ring);
  const ambient=new THREE.HemisphereLight('#d9f4ff','#101827',1.45);
  const key=new THREE.DirectionalLight('#ffffff',2.2);key.position.set(3,4,5);
  const fill=new THREE.PointLight(chapter.accent,18,9);fill.position.set(-3,-1,2);
  scene.add(ambient,key,fill);
  const mobile=matchMedia('(pointer:coarse)').matches||/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);
  const particleCount=Math.max(36,Math.min(profile.particles||90,mobile?120:220));
  const positions=new Float32Array(particleCount*3);
  for(let i=0;i<particleCount;i++){const radius=2.3+Math.random()*1.4,angle=Math.random()*Math.PI*2;positions[i*3]=Math.cos(angle)*radius;positions[i*3+1]=(Math.random()-.5)*3;positions[i*3+2]=Math.sin(angle)*radius;}
  const particleGeometry=new THREE.BufferGeometry();particleGeometry.setAttribute('position',new THREE.BufferAttribute(positions,3));
  const particleMaterial=new THREE.PointsMaterial({color:'#d9fff8',size:.022,transparent:true,opacity:.65,depthWrite:false});
  const particles=new THREE.Points(particleGeometry,particleMaterial);scene.add(particles);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,profile.dpr||1.2,mobile?1.35:1.8));
  renderer.setClearColor(0,0);
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure=profile.exposure||1.08;
  let alive=true,raf=0,last=0,dragging=false,lastX=0,lastY=0;
  function resize(){const rect=host.getBoundingClientRect();const w=Math.max(1,Math.round(rect.width)),h=Math.max(1,Math.round(rect.height));camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);}
  const observer=typeof ResizeObserver!=='undefined'?new ResizeObserver(resize):null;
  if(observer)observer.observe(host);else addEventListener('resize',resize);
  resize();
  function down(event){dragging=true;lastX=event.clientX;lastY=event.clientY;host.setPointerCapture?.(event.pointerId);}
  function move(event){if(!dragging)return;const dx=event.clientX-lastX,dy=event.clientY-lastY;lastX=event.clientX;lastY=event.clientY;model.rotation.y+=dx*.009;model.rotation.x+=dy*.009;}
  function up(){dragging=false;}
  function wheel(event){camera.position.z=THREE.MathUtils.clamp(camera.position.z+Math.sign(event.deltaY)*.28,3.2,7);camera.updateProjectionMatrix();}
  function onKeyDown(event){const step=.12;if(event.key==='ArrowLeft')model.rotation.y-=step;else if(event.key==='ArrowRight')model.rotation.y+=step;else if(event.key==='ArrowUp')model.rotation.x-=step;else if(event.key==='ArrowDown')model.rotation.x+=step;else if(event.key==='+'||event.key==='=')camera.position.z=Math.max(3.2,camera.position.z-.25);else if(event.key==='-')camera.position.z=Math.min(7,camera.position.z+.25);else return;event.preventDefault();camera.updateProjectionMatrix();}
  host.addEventListener('pointerdown',down);host.addEventListener('pointermove',move);host.addEventListener('pointerup',up);host.addEventListener('pointercancel',up);host.addEventListener('wheel',wheel,{passive:true});host.addEventListener('keydown',onKeyDown);
  function render(time){if(!alive)return;raf=requestAnimationFrame(render);if(document.hidden||time-last<32)return;last=time;if(!reduced&&!dragging){model.rotation.y+=.0035;model.rotation.x+=.0015;ring.rotation.z-=.0018;particles.rotation.y+=.0007;}renderer.render(scene,camera);onRender?.();}
  raf=requestAnimationFrame(render);
  const cleanup=()=>{if(!alive)return;alive=false;cancelAnimationFrame(raf);observer?.disconnect();if(!observer)removeEventListener('resize',resize);host.removeEventListener('pointerdown',down);host.removeEventListener('pointermove',move);host.removeEventListener('pointerup',up);host.removeEventListener('pointercancel',up);host.removeEventListener('wheel',wheel);host.removeEventListener('keydown',onKeyDown);geometry.dispose();edgeGeometry.dispose();material.dispose();edgeMaterial.dispose();ring.geometry.dispose();ringMaterial.dispose();particleGeometry.dispose();particleMaterial.dispose();renderer.dispose();try{renderer.forceContextLoss?.()}catch{}canvas.remove();};
  return cleanup;
}

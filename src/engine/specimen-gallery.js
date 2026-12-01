import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { getProfile } from './performance.js';
const IDS={shell:'tideglass-shell',orb:'pelagic-abyssal-orb',stack:'lithic-sediment-stack',aster:'aster-radial-bloom',fan:'nacre-pearl-fan',cairn:'cairn-mineral-stack',drift:'drift-seed-pod',coral:'coral-branching-specimen'};
export function mountSpecimenGallery(grid){
  const cards=[...grid.querySelectorAll('.product-card')],canvas=document.createElement('canvas');
  canvas.className='specimen-canvas';canvas.setAttribute('aria-label','Eight individual GLB 3D specimen models');grid.prepend(canvas);
  const profile=getProfile(),renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:profile.dpr>=1.35,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,profile.dpr,1.65));renderer.setClearColor(0x000000,0);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
  const loader=new GLTFLoader(),items=new Map(),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let alive=true,raf=0,last=0,loaded=0,failed=0;
  const note=document.createElement('div');note.className='specimen-loading';note.textContent='LOADING INDIVIDUAL GLB MODELS · 0/8';grid.append(note);
  function resize(){const r=grid.getBoundingClientRect();renderer.setSize(Math.max(1,Math.round(r.width)),Math.max(1,Math.round(r.height)),false)}
  function finish(){if(loaded+failed===cards.length){note.textContent=failed?('LOADED '+loaded+'/8 · '+failed+' FAILED'):'8 INDIVIDUAL GLB MODELS READY';if(!failed)note.remove();else note.classList.add('error')}}
  for(const card of cards){
    const view=card.querySelector('.model-view'),key=IDS[view?.dataset.model];
    if(!key){failed++;finish();continue}
    loader.load('/models/'+key+'.glb',gltf=>{
      if(!alive)return;
      const object=gltf.scene.clone(true);object.updateMatrixWorld(true);
      const bounds=new THREE.Box3().setFromObject(object),center=bounds.getCenter(new THREE.Vector3()),size=bounds.getSize(new THREE.Vector3());
      object.position.sub(center);object.scale.multiplyScalar(1.55/Math.max(size.x,size.y,size.z,.001));
      const pivot=new THREE.Group();pivot.add(object);
      const scene=new THREE.Scene();scene.add(new THREE.HemisphereLight(0xd8f4ff,0x17212d,2));
      const keyLight=new THREE.DirectionalLight(0xffe4bf,3);keyLight.position.set(3,4,5);scene.add(keyLight);
      const fill=new THREE.PointLight(0x65d9dc,14,8);fill.position.set(-3,1,2);scene.add(fill);scene.add(pivot);
      const camera=new THREE.PerspectiveCamera(32,1,.1,30);camera.position.set(0,.12,4.25);camera.lookAt(0,0,0);
      const item={scene,pivot,camera,view,rx:0,ry:0,phase:items.size*.7};items.set(card,item);loaded++;finish();
      card.addEventListener('pointermove',e=>{const r=view.getBoundingClientRect();item.ry=((e.clientX-r.left)/r.width-.5)*.9;item.rx=-((e.clientY-r.top)/r.height-.5)*.6});
      card.addEventListener('pointerleave',()=>{item.ry=0;item.rx=0});
    },undefined,error=>{failed++;view.innerHTML='<span class="model-error">GLB LOAD ERROR</span>';console.error('Failed to load Saltmere model:',key,error);finish()});
  }
  function frame(t){
    if(!alive)return;raf=requestAnimationFrame(frame);
    if(document.hidden||t-last<24)return;last=t;
    const rect=grid.getBoundingClientRect(),h=rect.height;renderer.setScissorTest(true);
    for(const item of items.values()){
      const r=item.view.getBoundingClientRect(),x=r.left-rect.left,y=r.top-rect.top,w=r.width,hh=r.height;
      if(w<=0||hh<=0||r.bottom<rect.top||r.top>rect.bottom)continue;
      renderer.setViewport(x,h-y-hh,w,hh);renderer.setScissor(x,h-y-hh,w,hh);renderer.clear(true,true,true);
      item.camera.aspect=w/hh;item.camera.updateProjectionMatrix();
      if(!reduced)item.pivot.rotation.y+=.0026;
      item.pivot.rotation.y+=(item.ry-item.pivot.rotation.y)*.06;item.pivot.rotation.x+=(item.rx-item.pivot.rotation.x)*.06;
      renderer.render(item.scene,item.camera);
    }
    renderer.setScissorTest(false);
  }
  const observer=new ResizeObserver(resize);observer.observe(grid);resize();raf=requestAnimationFrame(frame);
  return()=>{alive=false;cancelAnimationFrame(raf);observer.disconnect();renderer.dispose();for(const item of items.values())item.scene.traverse(o=>{if(o.isMesh){o.geometry.dispose();if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material.dispose()}});canvas.remove();note.remove()};
}
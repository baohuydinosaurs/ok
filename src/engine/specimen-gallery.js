import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { getProfile } from './performance.js';

const IDS={shell:'tideglass-shell',orb:'pelagic-abyssal-orb',stack:'lithic-sediment-stack',aster:'aster-radial-bloom',fan:'nacre-pearl-fan',cairn:'cairn-mineral-stack',drift:'drift-seed-pod',coral:'coral-branching-specimen'};

export function mountSpecimenGallery(grid){
  const cards=[...grid.querySelectorAll('.product-card')];
  const canvas=document.createElement('canvas');
  canvas.className='specimen-canvas';
  canvas.setAttribute('aria-label','Eight interactive GLB 3D specimen models');
  grid.prepend(canvas);
  const profile=getProfile();
  const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:profile.dpr>=1.35,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,profile.dpr,1.65));
  renderer.setClearColor(0x000000,0);
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.12;
  const loader=new GLTFLoader();
  const scenes=new Map();
  const cameras=new Map();
  let alive=true,raf=0,last=0,loaded=false;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hemi=new THREE.HemisphereLight(0xd8f4ff,0x17212d,2.0);
  const key=new THREE.DirectionalLight(0xffe4bf,3.0);key.position.set(3,4,5);
  const rim=new THREE.PointLight(0x65d9dc,16,8);rim.position.set(-3,1,2);
  const loaderNote=document.createElement('div');loaderNote.className='specimen-loading';loaderNote.textContent='LOADING 8 GLB SPECIMENS…';grid.append(loaderNote);
  function resize(){
    const r=grid.getBoundingClientRect(),w=Math.max(1,Math.round(r.width)),h=Math.max(1,Math.round(r.height));
    renderer.setSize(w,h,false);
  }
  function prepare(gltf){
    for(const card of cards){
      const view=card.querySelector('.model-view'),key=IDS[view?.dataset.model];
      const source=key&&gltf.scene.getObjectByName(key);
      if(!source)continue;
      const object=source.clone(true);
      object.updateMatrixWorld(true);
      const bounds=new THREE.Box3().setFromObject(object),center=bounds.getCenter(new THREE.Vector3()),size=bounds.getSize(new THREE.Vector3());
      object.position.sub(center);
      object.scale.multiplyScalar(1.55/Math.max(size.x,size.y,size.z,0.001));
      const pivot=new THREE.Group();pivot.add(object);
      const scene=new THREE.Scene();scene.add(hemi.clone(),keyLight(),rim.clone(),pivot);
      const camera=new THREE.PerspectiveCamera(32,1,.1,30);camera.position.set(0,.12,4.25);camera.lookAt(0,0,0);
      scenes.set(card,{scene,pivot,camera,view,phase:Math.random()*6,rx:0,ry:0});
      card.addEventListener('pointermove',e=>{const r=view.getBoundingClientRect();const nx=(e.clientX-r.left)/r.width-.5,ny=(e.clientY-r.top)/r.height-.5;const item=scenes.get(card);if(item){item.ry=nx*.85;item.rx=-ny*.55}});
      card.addEventListener('pointerleave',()=>{const item=scenes.get(card);if(item){item.ry=0;item.rx=0}});
    }
    loaderNote.remove();loaded=true;resize();
  }
  function keyLight(){const l=new THREE.DirectionalLight(0xffffff,2.2);l.position.set(-4,2,3);return l}
  loader.load('/models/saltmere-specimens.glb',prepare,undefined,error=>{
    console.error('Saltmere GLB bundle failed to load',error);
    loaderNote.textContent='3D MODEL LOAD FAILED · CHECK /models/saltmere-specimens.glb';
    loaderNote.classList.add('error');
  });
  const observer=new ResizeObserver(resize);observer.observe(grid);
  function frame(t){
    if(!alive)return;raf=requestAnimationFrame(frame);
    if(!loaded||document.hidden||t-last<24)return;last=t;
    const rect=grid.getBoundingClientRect(),h=rect.height;
    renderer.setScissorTest(true);
    for(const [card,item] of scenes){
      const r=item.view.getBoundingClientRect();
      const x=r.left-rect.left,y=r.top-rect.top,w=r.width,hh=r.height;
      if(w<=0||hh<=0||r.bottom<rect.top||r.top>rect.bottom)continue;
      renderer.setViewport(x,h-y-hh,w,hh);renderer.setScissor(x,h-y-hh,w,hh);
      renderer.clear(true,true,true);
      if(!reduced)item.pivot.rotation.y+=.0028;
      item.pivot.rotation.y+=(item.ry-item.pivot.rotation.y)*.055;
      item.pivot.rotation.x+=(item.rx-item.pivot.rotation.x)*.055;
      renderer.render(item.scene,item.camera);
    }
    renderer.setScissorTest(false);
  }
  resize();raf=requestAnimationFrame(frame);
  return()=>{alive=false;cancelAnimationFrame(raf);observer.disconnect();renderer.dispose();for(const item of scenes.values()){item.scene.traverse(o=>{if(o.isMesh){o.geometry.dispose();if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material.dispose()}})}canvas.remove();loaderNote.remove()};
}
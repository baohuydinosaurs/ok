import'./styles/main.css';
import{chapters,REQUIREMENT_COUNT}from'./data/chapters.js';
import{getProfile}from'./engine/performance.js';
import{createScene}from'./engine/scene.js';
import{mountPerformanceIsland}from'./ui/performance-island.js';
import{mountSpecimenGallery}from'./engine/specimen-gallery.js';
const app=document.querySelector('#app');if(!app)throw new Error('Missing #app root.');
const monitor=mountPerformanceIsland(),profile=getProfile(),canvas=document.createElement('canvas');canvas.id='scene';canvas.setAttribute('aria-label','3D book environment');
app.innerHTML='<div class="world" id="world"></div><header class="mast"><strong>BAOHUY / NEON TRINER</strong><span>55 WORLDS · ONE DIGITAL BOOK</span></header><main class="book-stage"><section class="book" id="book" aria-label="NEON TRINER digital book"><div class="spread"><article class="leaf left" id="left-leaf"></article><article class="leaf right" id="right-leaf"></article></div><div class="cover"><div class="cover-face cover-front"><div class="cover-title"><small>AN EXPERIMENT IN DIGITAL WORLDS</small><h1>NEON<br>TRINER</h1><p>DESIGN · ENGINEERING · IMAGINATION</p><span>FOUNDED BY BAOHUY</span></div></div><div class="cover-face cover-back"></div></div></section><button class="open-book" id="open-book">OPEN THE BOOK ↗</button></main><nav class="book-nav" id="book-nav" hidden><button id="prev">← PREVIOUS</button><button id="catalog-open">55 WORLDS</button><span id="page-count">01 / 55</span><button id="close">CLOSE BOOK</button><button id="sound-toggle" aria-pressed="true">SOUND ON</button><button id="next" class="primary">NEXT →</button></nav><section class="chapter-view" id="chapter-view" aria-live="polite"></section><section class="catalog-overlay" id="catalog-overlay" hidden><div class="catalog-shell"><header><div><small>NEON TRINER / INDEX</small><h2>Explore 55 worlds</h2></div><button id="catalog-close" aria-label="Close catalog">✕</button></header><label class="catalog-search-label" for="catalog-search">SEARCH THE BOOK</label><input id="catalog-search" type="search" placeholder="Search a world or subject"><div class="catalog-meta"><span id="catalog-result-count">55 EXPERIENCES</span><span>SELECT A WORLD</span></div><div class="catalog-grid" id="catalog-grid"></div></div></section>';

// CINEMATIC ENTRY: the book remains behind a full black curtain until the visitor performs the reveal gesture.
const intro=document.createElement('section');
intro.className='intro-curtain';
intro.setAttribute('aria-label','NEON TRINER cinematic introduction');
intro.innerHTML='<div class="intro-black"></div><div class="intro-instructions"><small>NEON TRINER / THE BOOK IS WAITING</small><h2>REVEAL THE UNKNOWN</h2><p>Drag A to the left or C to the right</p><div class="intro-handles"><button class="intro-handle" data-direction="-1" aria-label="Drag A to the left">A <span>←</span></button><button class="intro-handle" data-direction="1" aria-label="Drag C to the right"><span>→</span> C</button></div><small class="intro-mobile-hint">ON MOBILE, SWIPE LEFT OR RIGHT</small></div><div class="intro-spotlight"></div>';
document.body.append(intro);
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
let introStarted=false;
function beginIntro(direction){
 if(introStarted)return;
 introStarted=true;
 intro.classList.add('curtain-opening',direction<0?'reveal-left':'reveal-right');
 intro.querySelector('.intro-instructions').classList.add('intro-hidden');
 if(reduceMotion){finishIntro();return;}
 setTimeout(()=>intro.classList.add('spotlight-on'),2000);
 setTimeout(()=>{intro.classList.add('book-approach');book.classList.add('intro-zoom');},3300);
 setTimeout(()=>{finishIntro();},4900);
}
function finishIntro(){
 book.classList.remove('intro-zoom');
 intro.classList.add('intro-finished');
 open.click();
 setTimeout(()=>intro.remove(),900);
}
intro.querySelectorAll('[data-direction]').forEach(handle=>{
 let startX=0,dragging=false;
 handle.addEventListener('pointerdown',e=>{dragging=true;startX=e.clientX;handle.setPointerCapture(e.pointerId);handle.classList.add('is-dragging');});
 handle.addEventListener('pointerup',e=>{if(!dragging)return;dragging=false;handle.classList.remove('is-dragging');const dx=e.clientX-startX,dir=Number(handle.dataset.direction);if(Math.abs(dx)>38&&Math.sign(dx)===dir)beginIntro(dir);});
 handle.addEventListener('pointercancel',()=>{dragging=false;handle.classList.remove('is-dragging');});
});
let swipeStart=null;
intro.addEventListener('pointerdown',e=>{if(e.target.closest('.intro-handle'))return;swipeStart={x:e.clientX,y:e.clientY};});
intro.addEventListener('pointerup',e=>{if(!swipeStart)return;const dx=e.clientX-swipeStart.x,dy=e.clientY-swipeStart.y;swipeStart=null;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.2)beginIntro(Math.sign(dx));});
intro.addEventListener('pointercancel',()=>{swipeStart=null;});
addEventListener('keydown',e=>{if(introStarted)return;if(e.key.toLowerCase()==='a')beginIntro(-1);if(e.key.toLowerCase()==='c')beginIntro(1);});

document.querySelector('#world').prepend(canvas);let disposeScene=null;try{disposeScene=createScene(canvas,profile,()=>monitor.onRender())}catch(e){console.warn('WebGL fallback',e);canvas.hidden=true;monitor.onRender()}
const book=document.querySelector('#book'),nav=document.querySelector('#book-nav'),open=document.querySelector('#open-book'),left=document.querySelector('#left-leaf'),right=document.querySelector('#right-leaf'),view=document.querySelector('#chapter-view'),catalog=document.querySelector('#catalog-overlay'),grid=document.querySelector('#catalog-grid'),search=document.querySelector('#catalog-search');let page=0,galleryDispose=null;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function spread(){const make=(ch,n)=>'<span class="paper-kicker">'+esc(ch.eyebrow)+'</span><h2>'+esc(ch.title)+'</h2><p>'+esc(ch.subtitle)+'</p><div class="leaf-art art-'+esc(ch.art)+'" style="--glow:'+ch.accent+'"></div><p>'+esc(ch.body)+'</p><button class="page-action">EXPLORE WORLD ↗</button><div class="folio"><span>NEON TRINER</span><span>'+String(n).padStart(2,'0')+' / 55</span></div>';const a=chapters[page],b=chapters[Math.min(page+1,54)];left.innerHTML=make(a,page+1);right.innerHTML=make(b,Math.min(page+2,55));left.querySelector('button').onclick=()=>show(a);right.querySelector('button').onclick=()=>show(b);document.querySelector('#page-count').textContent=String(page+1).padStart(2,'0')+' / '+REQUIREMENT_COUNT;document.querySelector('#prev').disabled=page===0;document.querySelector('#next').disabled=page>=54}
function show(ch){galleryDispose?.();galleryDispose=null;disposeScene?.setActive?.(false);const author=ch.id===3,foundry=ch.id===50,gallery=ch.id===9;let special='';
if(author)special='<article class="info-card author-profile"><small>PROFILE / FOUNDER</small><div class="author-identity"><div class="author-monogram">BH</div><div><h2>BaoHuy</h2><p>Founder and creator of NEON TRINER.</p></div></div><p class="author-note">The original supplied avatar will be connected from its source asset. No replacement portrait is used.</p></article><article class="info-card"><small>JOURNEY</small><h2>Project milestones</h2><p>Concept, 3D book foundation, modular engine, expansion and refinement. Milestones are recorded only when supported by repository history.</p></article><article class="info-card"><small>RESOURCE VAULT</small><h2>Tools and references</h2><p>Three.js, Vite, GLTFLoader, GLTFExporter, GitHub Actions and Playwright. Each resource is mapped to its technical purpose.</p></article><article class="info-card"><small>VERSION HISTORY</small><h2>Verified repository history</h2><p>Version history is based on actual commits, not invented release notes.</p><a class="resource-link" href="https://github.com/baohuydinosaurs/ok/commits/neon-triner/modular-rebuild" target="_blank" rel="noreferrer">VIEW COMMIT HISTORY ↗</a></article><article class="info-card"><small>CHANGELOG</small><h2>Old weaknesses / new strengths</h2><p>Only source-backed changes and tested fixes are marked verified.</p></article><article class="info-card"><small>CREDITS</small><h2>Thanks for visiting my website, guys!😈</h2></article>';
if(foundry)special='<article class="info-card"><small>RESOURCE PIPELINE</small><h2>Build with evidence</h2><p>Every resource is reviewed for capability, compatibility, license, cost and the NEON module it supports.</p><div class="foundry-stages"><span>DISCOVERED</span><span>REVIEWED</span><span>APPROVED</span><span>INTEGRATED</span><span>VERIFIED</span></div><a class="resource-link" href="https://threejs.org/docs/" target="_blank" rel="noreferrer">THREE.JS DOCS ↗</a> · <a class="resource-link" href="https://gsap.com/docs/v3/" target="_blank" rel="noreferrer">GSAP DOCS ↗</a> · <a class="resource-link" href="https://playwright.dev/docs/intro" target="_blank" rel="noreferrer">PLAYWRIGHT DOCS ↗</a></article>';
if(gallery)special='<article class="info-card specimen-archive"><small>SPECIMEN ARCHIVE / REALTIME GLB</small><h2>Eight 3D objects</h2><p>Rotate the specimens and export textured GLB files.</p><div class="product-grid">'+[['Tideglass','shell'],['Pelagic','orb'],['Lithic','stack'],['Aster','aster'],['Nacre','fan'],['Cairn','cairn'],['Drift','drift'],['Coral','coral']].map((p,i)=>'<div class="product-card"><div class="product-shape model-view" data-model="'+p[1]+'"></div><h3>'+p[0]+'</h3><a class="glb-item-download" href="'+import.meta.env.BASE_URL+'models/'+({shell:'tideglass-shell',orb:'pelagic-abyssal-orb',stack:'lithic-sediment-stack',aster:'aster-radial-bloom',fan:'nacre-pearl-fan',cairn:'cairn-mineral-stack',drift:'drift-seed-pod',coral:'coral-branching-specimen'})[p[1]]+'.glb" download>DOWNLOAD GLB ↗</a></div>').join('')+'</div></article>';
view.innerHTML='<header class="chapter-nav"><span>'+esc(ch.eyebrow)+' / WORLD '+String(ch.id).padStart(2,'0')+' OF 55</span><button id="back-book">↙ RETURN TO BOOK</button></header><section class="chapter-hero" style="--accent:'+ch.accent+';--accent-glow:'+ch.accent+'44"><small>'+esc(ch.category)+'</small><h1>'+esc(ch.title)+'</h1><p>'+esc(ch.subtitle)+'</p><span class="world-index">WORLD '+String(ch.id).padStart(2,'0')+' / 55</span></section><section class="chapter-content"><article class="info-card story-card"><small>THE WORLD</small><h2>'+esc(ch.title)+'</h2><p>'+esc(ch.body)+'</p><div class="art-scene art-'+esc(ch.art)+'" style="--accent:'+ch.accent+';--accent-glow:'+ch.accent+'55"></div></article>'+ch.sections.map((f,i)=>'<article class="info-card"><small>0'+(i+1)+' / FIELD</small><h2>'+esc(f[0])+'</h2><p>'+esc(f[1])+'</p></article>').join('')+special+'</section><footer class="world-footer"><span>NEON TRINER · BAOHUY</span><span>WORLD '+String(ch.id).padStart(2,'0')+' / 55</span></footer>';
book.classList.add('travel-zoom');view.classList.add('transition-ready');view.scrollTop=0;setTimeout(()=>{view.classList.add('active');book.classList.remove('travel-zoom');},420);if(gallery){try{const g=view.querySelector('.product-grid');if(g)galleryDispose=mountSpecimenGallery(g,()=>monitor.onRender())}catch(error){console.error('Specimen gallery unavailable',error);const archive=view.querySelector('.specimen-archive');if(archive)archive.insertAdjacentHTML('beforeend','<p class="gallery-fallback">3D preview is unavailable on this device. Direct GLB downloads remain available.</p>')}}view.querySelector('#back-book').onclick=close}
function close(){galleryDispose?.();galleryDispose=null;view.classList.remove('active','transition-ready');book.classList.remove('travel-zoom');disposeScene?.setActive?.(true)}
function catalogRender(q=''){const s=q.trim().toLowerCase(),found=chapters.filter(c=>(c.title+' '+c.category+' '+c.subtitle).toLowerCase().includes(s));grid.innerHTML=found.map(c=>'<button class="catalog-card" data-id="'+c.id+'" style="--card-accent:'+c.accent+'"><span>'+String(c.id).padStart(2,'0')+'</span><b>'+esc(c.title)+'</b><small>'+esc(c.category)+'</small><i>OPEN WORLD ↗</i></button>').join('')||'<p class="catalog-empty">No matching worlds.</p>';document.querySelector('#catalog-result-count').textContent=found.length+' / 55 EXPERIENCES';grid.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>{catalog.hidden=true;show(chapters[Number(b.dataset.id)-1])})}

let audioContext=null,soundEnabled=true,soundVariant=0;
function pageSound(intensity=1){
 if(!soundEnabled||document.hidden)return;
 try{
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  audioContext??=new AC();if(audioContext.state==='suspended')audioContext.resume();
  const now=audioContext.currentTime,buffer=audioContext.createBuffer(1,Math.floor(audioContext.sampleRate*.22),audioContext.sampleRate),data=buffer.getChannelData(0);
  for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*Math.pow(1-i/data.length,2.2);
  const noise=audioContext.createBufferSource();noise.buffer=buffer;
  const filter=audioContext.createBiquadFilter();filter.type='lowpass';filter.frequency.setValueAtTime(2300+Math.min(1.8,intensity)*900,now);filter.frequency.exponentialRampToValueAtTime(420,now+.2);
  const gain=audioContext.createGain();gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.055*Math.min(1.5,intensity),now+.018);gain.gain.exponentialRampToValueAtTime(.0001,now+.22);
  noise.connect(filter).connect(gain).connect(audioContext.destination);noise.start(now);noise.stop(now+.23);
  const osc=audioContext.createOscillator(),settle=audioContext.createGain();osc.type='sine';osc.frequency.setValueAtTime(soundVariant++%3===0?180:145,now+.18);osc.frequency.exponentialRampToValueAtTime(72,now+.34);settle.gain.setValueAtTime(.0001,now+.18);settle.gain.exponentialRampToValueAtTime(.025,now+.2);settle.gain.exponentialRampToValueAtTime(.0001,now+.36);osc.connect(settle).connect(audioContext.destination);osc.start(now+.18);osc.stop(now+.37);
 }catch(error){console.debug('Page audio unavailable',error);}
}
document.querySelector('#sound-toggle')?.addEventListener('click',e=>{soundEnabled=!soundEnabled;e.currentTarget.textContent=soundEnabled?'SOUND ON':'SOUND OFF';e.currentTarget.setAttribute('aria-pressed',String(soundEnabled));});

open.onclick=()=>{book.classList.add('open');open.hidden=true;nav.hidden=false;spread()};function turn(d,intensity=1){if(book.classList.contains('turning'))return;pageSound(intensity);const n=Math.max(0,Math.min(54,page+d*2));if(n===page)return;book.classList.remove('turn-next','turn-prev');void book.offsetWidth;book.classList.add('turning',d>0?'turn-next':'turn-prev');setTimeout(()=>{page=n;spread()},330);setTimeout(()=>book.classList.remove('turning','turn-next','turn-prev'),820)}
document.querySelector('#prev').onclick=()=>turn(-1);document.querySelector('#next').onclick=()=>turn(1);document.querySelector('#close').onclick=()=>{book.classList.remove('open');open.hidden=false;nav.hidden=true};document.querySelector('#catalog-open').onclick=()=>{catalogRender(search.value);catalog.hidden=false;search.focus()};document.querySelector('#catalog-close').onclick=()=>catalog.hidden=true;search.oninput=()=>catalogRender(search.value);catalog.onclick=e=>{if(e.target===catalog)catalog.hidden=true};
book.addEventListener('pointerdown',e=>{book.dataset.x=e.clientX;book.dataset.y=e.clientY});book.addEventListener('pointerup',e=>{if(book.dataset.x===undefined)return;const dx=e.clientX-Number(book.dataset.x),dy=e.clientY-Number(book.dataset.y);delete book.dataset.x;delete book.dataset.y;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.25)turn(dx<0?1:-1,Math.min(1.8,Math.abs(dx)/110))});book.addEventListener('pointercancel',()=>{delete book.dataset.x;delete book.dataset.y});
addEventListener('keydown',e=>{if(e.key==='Escape'){if(!catalog.hidden)catalog.hidden=true;else if(view.classList.contains('active'))close()}if(e.key==='ArrowRight'&&!nav.hidden&&!view.classList.contains('active'))turn(1);if(e.key==='ArrowLeft'&&!nav.hidden&&!view.classList.contains('active'))turn(-1)});
spread();if(import.meta.hot)import.meta.hot.dispose(()=>{galleryDispose?.();disposeScene?.();monitor.dispose()});

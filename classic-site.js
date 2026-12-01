const shots = [{"src": "assets/screenshots/legacy-lab-coach-selection.png", "title": "NEW · Legacy Lab — Select your Coach", "text": "Real in-game screenshot supplied by ItsVexor: Legacy Lab by DIEGUINHODG with Legacy Sensor 1.7.0 Beta. Experimental Kinect10.dll R2 bridge."}, {"src": "assets/screenshots/settings.webp", "title": "Settings", "text": "Actual Legacy Sensor interface screenshot from the supplied v1.7.0 website archive."}, {"src": "assets/screenshots/about-guide.webp", "title": "About Guide", "text": "Actual Legacy Sensor interface screenshot from the supplied v1.7.0 website archive."}, {"src": "assets/screenshots/about-performance.webp", "title": "About Performance", "text": "Actual Legacy Sensor interface screenshot from the supplied v1.7.0 website archive."}, {"src": "assets/screenshots/camera-preview.webp", "title": "Camera Preview", "text": "Actual Legacy Sensor interface screenshot from the supplied v1.7.0 website archive."}, {"src": "assets/screenshots/challenges.webp", "title": "Challenges", "text": "Actual Legacy Sensor interface screenshot from the supplied v1.7.0 website archive."}, {"src": "assets/screenshots/collection-book.webp", "title": "Collection Book", "text": "Actual Legacy Sensor interface screenshot from the supplied v1.7.0 website archive."}, {"src": "assets/screenshots/gift-machine.webp", "title": "Gift Machine", "text": "Actual Legacy Sensor interface screenshot from the supplied v1.7.0 website archive."}, {"src": "assets/screenshots/locker-room.webp", "title": "Locker Room", "text": "Actual Legacy Sensor interface screenshot from the supplied v1.7.0 website archive."}, {"src": "assets/screenshots/party-master.webp", "title": "Party Master", "text": "Actual Legacy Sensor interface screenshot from the supplied v1.7.0 website archive."}, {"src": "assets/screenshots/photo-booth.webp", "title": "Photo Booth", "text": "Actual Legacy Sensor interface screenshot from the supplied v1.7.0 website archive."}, {"src": "assets/screenshots/player-card.webp", "title": "Player Card", "text": "Actual Legacy Sensor interface screenshot from the supplied v1.7.0 website archive."}, {"src": "assets/screenshots/quiz-difficulty.webp", "title": "Quiz Difficulty", "text": "Actual Legacy Sensor interface screenshot from the supplied v1.7.0 website archive."}, {"src": "assets/screenshots/quiz-playing.webp", "title": "Quiz Playing", "text": "Actual Legacy Sensor interface screenshot from the supplied v1.7.0 website archive."}, {"src": "assets/screenshots/quiz-time.webp", "title": "Quiz Time", "text": "Actual Legacy Sensor interface screenshot from the supplied v1.7.0 website archive."}, {"src": "assets/screenshots/quiz-welcome.webp", "title": "Quiz Welcome", "text": "Actual Legacy Sensor interface screenshot from the supplied v1.7.0 website archive."}, {"src": "assets/screenshots/session-results.webp", "title": "Session Results", "text": "Actual Legacy Sensor interface screenshot from the supplied v1.7.0 website archive."}, {"src": "assets/screenshots/settings-audio-players.webp", "title": "Settings Audio Players", "text": "Actual Legacy Sensor interface screenshot from the supplied v1.7.0 website archive."}, {"src": "assets/screenshots/settings-quick-preset.webp", "title": "Settings Quick Preset", "text": "Actual Legacy Sensor interface screenshot from the supplied v1.7.0 website archive."}, {"src": "assets/screenshots/settings-scoring.webp", "title": "Settings Scoring", "text": "Actual Legacy Sensor interface screenshot from the supplied v1.7.0 website archive."}, {"src": "assets/screenshots/settings-seasonal.webp", "title": "Settings Seasonal", "text": "Actual Legacy Sensor interface screenshot from the supplied v1.7.0 website archive."}, {"src": "assets/screenshots/tracking-setup.webp", "title": "Tracking Setup", "text": "Actual Legacy Sensor interface screenshot from the supplied v1.7.0 website archive."}, {"src": "assets/screenshots/webapp-qr-privacy.webp", "title": "Webapp Qr Privacy", "text": "Actual Legacy Sensor interface screenshot from the supplied v1.7.0 website archive."}];
let index = 0;
const image = document.querySelector('#mainShot');
const title = document.querySelector('#shotTitle');
const text = document.querySelector('#shotText');
const counter = document.querySelector('#shotIndex');
const thumbs = document.querySelector('#thumbs');
function renderThumbs(){
  thumbs.innerHTML='';
  shots.forEach((s,i)=>{
    const b=document.createElement('button'); b.className='thumb'+(i===index?' active':''); b.setAttribute('aria-label',`Show ${s.title}`);
    b.innerHTML=`<img src="${s.src}" alt="" loading="lazy" decoding="async">`; b.onclick=()=>{index=i;renderShot()}; thumbs.appendChild(b);
  });
}
function renderShot(){
  const s=shots[index]; image.src=s.src; image.alt=s.title; title.textContent=s.title; text.textContent=s.text; counter.textContent=String(index+1).padStart(2,'0')+' / '+String(shots.length).padStart(2,'0'); renderThumbs();
}
document.querySelector('#prevShot').onclick=()=>{index=(index-1+shots.length)%shots.length;renderShot()};
document.querySelector('#nextShot').onclick=()=>{index=(index+1)%shots.length;renderShot()};
renderShot();

const navLinks=[...document.querySelectorAll('.nav a')];
const sections=[...document.querySelectorAll('main section[id]')];
if ('IntersectionObserver' in window) {
  const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){navLinks.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id));}})},{rootMargin:'-35% 0px -55% 0px'});
  sections.forEach(s=>observer.observe(s));
}



const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
// Keep the page lightweight on mobile Safari. The startup video only begins
// when it is close to the viewport instead of competing with the first render.
const startupVideo = document.querySelector('.startup-video');
if (startupVideo) {
  const canAutoPlay = window.matchMedia('(min-width: 721px)').matches && !reduceMotion;
  if (canAutoPlay && 'IntersectionObserver' in window) {
    const videoObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          startupVideo.preload = 'metadata';
          startupVideo.play().catch(() => {});
        } else {
          startupVideo.pause();
        }
      });
    }, { rootMargin: '200px 0px' });
    videoObserver.observe(startupVideo);
  }
}

const menu = document.querySelector('.nav-toggle'); const menuNav = document.querySelector('.nav');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true'; menu.setAttribute('aria-expanded',String(!open));menuNav.classList.toggle('open',!open);});
menuNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');menuNav.classList.remove('open');}));
const dlg=document.querySelector('#classicShotDialog'); const large=document.querySelector('#classicShotLarge');
image.tabIndex=0; image.setAttribute('role','button'); function zoom(){large.src=shots[index].src;large.alt=shots[index].title;dlg.showModal();} image.addEventListener('click',zoom);image.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();zoom();}});document.querySelector('#classicShotClose').onclick=()=>dlg.close();dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close();});

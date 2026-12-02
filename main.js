'use strict';
const root = document.querySelector('.carousel');
const slot = document.querySelector('#slide-slot');
const selectors = document.querySelector('#indicators');
const position = document.querySelector('#position b');
const original = slot.querySelector('.art').innerHTML;
const frame = marks => `<svg viewBox="0 0 400 192" fill="none"><ellipse cx="201" cy="101" rx="169" ry="60" stroke="currentColor" opacity=".4"/><ellipse cx="201" cy="101" rx="188" ry="75" stroke="currentColor" stroke-dasharray="1 7" opacity=".58"/><circle cx="351" cy="75" r="4" fill="currentColor"/><circle cx="47" cy="125" r="2.5" fill="currentColor"/>${marks}</svg>`;
const services = [
 {name:'CAC registration', note:'Independent registration support. Get a private quote after we talk.', action:'View consultation details', url:'#cac', color:'#989bf56e', edge:'#bac9ff82', artColor:'#d0d8ff', art:original},
 {name:'Bookkeeping', note:'See what came in, what went out, and who still owes you.', action:'View sample cashbook', url:'./demo.html', color:'#5d9cf58a', edge:'#99c5ff85', artColor:'#cce4ff', art:frame('<rect x="152" y="35" width="133" height="111" rx="12" fill="#4B76CE" stroke="#ABD4FF"/><rect x="113" y="46" width="145" height="109" rx="11" fill="#D7E9FF" stroke="white"/><path d="M128 74h113m-113 21h113m-113 20h113m-113 21h113m-66-68v72" stroke="#88B2E8" stroke-width="1.4"/><path d="M136 84h20m-20 21h18m-18 20h22m37-41h36m-36 21h30m-30 20h35" stroke="#305AA7" stroke-width="4" stroke-linecap="round"/><circle cx="256" cy="128" r="21" fill="#426CD5" stroke="#D7E9FF"/><path d="m248 128 6 6 10-12" stroke="white" stroke-width="2.8" stroke-linecap="round"/>')},
 {name:'Starter websites', note:'Give your business a clear and professional home online.', action:'Explore starter websites', url:'#websites', color:'#4bb3d782', edge:'#9ddaea8a', artColor:'#bcebf9', art:frame('<rect x="98" y="44" width="202" height="110" rx="13" fill="#D4F4FF" stroke="white"/><path d="M98 65h202" stroke="#81AFC3"/><g fill="#276780"><circle cx="114" cy="54.5" r="2.6"/><circle cx="124" cy="54.5" r="2.6"/><circle cx="134" cy="54.5" r="2.6"/><rect x="116" y="85" width="61" height="9" rx="3"/><rect x="116" y="104" width="44" height="6" rx="3"/></g><rect x="192" y="78" width="91" height="60" rx="7" fill="#66C1D8"/><path d="m202 124 20-19 11 9 15-20 23 30" stroke="#155D7D" stroke-width="2.6" stroke-linecap="round"/>')},
 {name:'Product marketing', note:'Show your products with short ads, reels and graphics.', action:'Explore product marketing', url:'#marketing', color:'#a77be682', edge:'#d3bcff8a', artColor:'#ead6ff', art:frame('<rect x="189" y="39" width="100" height="112" rx="12" fill="#7856B2" stroke="#C5A9F2"/><rect x="123" y="34" width="101" height="124" rx="12" fill="#EBDFFF" stroke="white"/><circle cx="174" cy="84" r="29" fill="#AC88E5"/><path d="M174 55c21 14 21 44 0 58-21-14-21-44 0-58Z" fill="#6244A2"/><path d="M142 125h63m-63 12h31" stroke="#6244A2" stroke-width="4" stroke-linecap="round"/><path d="m242 81 25 15-25 15z" fill="#F8EBFF"/>')},
 {name:'Business automation', note:'Keep enquiries and follow-ups from slipping through.', action:'Explore business automation', url:'#automation', color:'#4cb5a280', edge:'#9eead691', artColor:'#c2f4e3', art:frame('<path d="M137 100h33m59 0h38m-67-19V53m0 67v28" stroke="#A0F0DB" stroke-width="2.2" stroke-dasharray="4 5"/><rect x="83" y="81" width="58" height="38" rx="9" fill="#9CE4D1" stroke="#E7FFF8"/><rect x="171" y="81" width="58" height="38" rx="9" fill="#E1FFF7" stroke="white"/><rect x="259" y="81" width="58" height="38" rx="9" fill="#9CE4D1" stroke="#E7FFF8"/><circle cx="200" cy="51" r="13" fill="#B7F4E3"/><circle cx="200" cy="149" r="13" fill="#B7F4E3"/><path d="m101 100 7 7 13-13m68 6 7 7 13-13m68 6 7 7 13-13" stroke="#155C50" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/>')}
];
let index = 0;
const sequenceChapters = services.map((_,i) => {
 const mark=document.createElement('span');
 mark.classList.toggle('is-current',i===0);
 selectors.append(mark);
 return mark;
});
const journey=document.querySelector('.hero-journey');
const stage=journey.querySelector('.dark');
const sequencePreference=window.matchMedia('(min-height: 620px) and (prefers-reduced-motion: no-preference)');
const wideSequence=window.matchMedia('(min-width: 52.001rem)');
const desktopDeck=root.querySelector('.desktop-deck');
function makeSlide(data,i) {
 const slide=document.createElement('div'); slide.className='slide';
 slide.setAttribute('role','group');slide.setAttribute('aria-roledescription','slide');slide.setAttribute('aria-label',`${i+1} of ${services.length}`);
 const art=document.createElement('div'); art.className='art'; art.setAttribute('aria-hidden','true'); art.innerHTML=data.art;
 const title=document.createElement('h2'); title.textContent=data.name;
 const body=document.createElement('p'); body.textContent=data.note;
 const link=document.createElement('a'); link.className='card-action'; link.href=data.url; link.textContent=data.action;
 slide.append(art,title,body,link);
 return slide;
}
function change(wanted,direction) {
 const next=Math.max(0,Math.min(services.length-1,wanted));
 if(next===index) return;
 index=next;
 const data=services[index];
 const slide=makeSlide(data,index); slide.classList.add('is-new'); slide.style.setProperty('--enter',direction>0?'8px':'-8px');
 const restoreFocus=slot.contains(document.activeElement);
 slot.replaceChildren(slide);
 if(restoreFocus) slide.querySelector('a').focus({preventScroll:true});
 root.style.setProperty('--glass',data.color);
 root.style.setProperty('--glass-edge',data.edge);
 root.style.setProperty('--art',data.artColor);
 position.textContent=String(index+1).padStart(2,'0');
 sequenceChapters.forEach((mark,i)=>mark.classList.toggle('is-current',i===index));
}
const heroCopy=journey.querySelector('.hero-copy');
const servicesTitle=journey.querySelector('.desktop-services-title');
const scrollCue=journey.querySelector('.hero-scroll-cue');
const desktopSpan=6.54;
scrollCue.addEventListener('click',()=>{
 const runway=journey.offsetHeight-stage.offsetHeight;
 if(runway>0) window.scrollTo({top:window.scrollY+journey.getBoundingClientRect().top+runway*(1.68/desktopSpan),behavior:'smooth'});
});
const serviceCopy=journey.querySelector('.desktop-service-copy');
const serviceStory=[
 ['Get your business registered.', 'We help you choose between a business name and a company, then prepare the documents for an accredited professional to file. You get a private quote after we talk.'],
 ['Know where your money goes.', 'We set up a cashbook to track what comes in, what goes out and which invoices are unpaid. We show you how to use it.'],
 ['Give customers a place to find you.', 'We build a starter website that explains what you do, shows your work and gives customers a clear way to reach you.'],
 ['Show people what makes your product worth buying.', 'We create short ads, reels and graphics that show your product clearly and give customers a next step.'],
 ['Keep enquiries from slipping through.', 'We help you capture new enquiries, track leads and organise follow-ups so you know who needs a response.']
];
const storyPanels=serviceStory.map(([title,body])=>{
 const panel=document.createElement('div');panel.className='service-story';
 panel.setAttribute('aria-hidden','true');
 const heading=document.createElement('h3');heading.textContent=title;
 const copy=document.createElement('p');copy.textContent=body;
 panel.append(heading,copy);serviceCopy.append(panel);
 return panel;
});
function paintDesktopIntro(progress) {
 const veil=smooth(clampUnit(progress/.76));
 const lead=1-smooth(clampUnit(progress/.51));
 const title=smooth(clampUnit((progress-.23)/.59));
 stage.style.setProperty('--navy-veil',veil.toFixed(4));
 stage.style.setProperty('--hero-lead',lead.toFixed(4));
 stage.style.setProperty('--hero-rise',`${(-20*(1-lead)).toFixed(2)}px`);
 stage.style.setProperty('--services-reveal',title.toFixed(4));
 stage.style.setProperty('--services-drop',`${(-36*(1-title)).toFixed(2)}px`);
 stage.classList.toggle('has-services-title',title>0);
 if(title<.5) servicesTitle.setAttribute('aria-hidden','true'); else servicesTitle.removeAttribute('aria-hidden');
 const cue=1-smooth(clampUnit(progress/.37));
 stage.style.setProperty('--cue-opacity',cue.toFixed(4));
 if(cue<.03 && document.activeElement===scrollCue) stage.querySelector('nav a').focus({preventScroll:true});
 scrollCue.inert=cue<.03;
 stage.classList.toggle('has-scroll-cue',cue>=.03);
 const travel=clampUnit((progress-.56)/(desktopSpan-.56));
 stage.style.setProperty('--light-visible',smooth(clampUnit((progress-.6)/.5)).toFixed(4));
 stage.style.setProperty('--light-x',`${(-19+travel*44).toFixed(2)}%`);
 stage.style.setProperty('--light-y',`${(12-travel*28).toFixed(2)}%`);
 const hideLead=lead<.08;
 if(hideLead && heroCopy.contains(document.activeElement)) stage.querySelector('nav a').focus({preventScroll:true});
 heroCopy.inert=hideLead;
}
const desktopCards=services.map((data,i)=>{
 const card=makeSlide(data,i); card.classList.add('desktop-card');
 card.inert=true; card.setAttribute('aria-hidden','true');
 card.style.setProperty('--glass',data.color);
 card.style.setProperty('--glass-edge',data.edge);
 card.style.setProperty('--art',data.artColor);
 desktopDeck.append(card);
 return card;
});
const clampUnit=n=>Math.min(1,Math.max(0,n));
const smooth=n=>n*n*(3-2*n);
let activeDesktop=-1, visibleDesktop=[];
function paintDesktop(progress) {
 // Desktop begins with a clean hero. Every stage is a position, not a timed animation.
 const chapter=Math.floor(progress);
 const outgoing=Math.min(services.length-1,chapter-1);
 const incoming=Math.min(services.length-1,chapter);
 const local=progress-chapter;
 const enter=outgoing<0?smooth(clampUnit(local/.8)):smooth(clampUnit((local-.32)/.68));
 const exit=outgoing<0?0:smooth(clampUnit((local-.32)/.61));
 const settled=outgoing===incoming;
 const active=settled?outgoing:enter>=.5?incoming:outgoing;
 const painted=[];
 if(outgoing>=0 && (settled || exit<1)) painted.push([outgoing,settled?1:1-exit,-46*(settled?0:exit),37*(settled?0:exit)]);
 if(!settled && enter>0) painted.push([incoming,enter,96*(1-enter),-66*(1-enter)]);
 const hadFocus=activeDesktop>=0 && desktopCards[activeDesktop].contains(document.activeElement);
 const nextVisible=painted.map(([i])=>i);
 for(const i of visibleDesktop) if(!nextVisible.includes(i)) {desktopCards[i].classList.remove('is-visible');storyPanels[i].classList.remove('is-visible');}
 for(const [i,opacity,x,y] of painted) {
  const card=desktopCards[i];
  card.style.setProperty('--card-x',`${x.toFixed(2)}px`);
  card.style.setProperty('--card-y',`${y.toFixed(2)}px`);
  card.style.setProperty('--card-opacity',opacity.toFixed(4));
  card.style.setProperty('--copy-y',`${(y*.26).toFixed(2)}px`);
  card.classList.add('is-visible');
  const story=storyPanels[i];
  // Cards overlap, but copy takes turns so two headlines never ghost together.
  const storyOpacity=settled?1:outgoing<0?opacity:i===incoming?smooth(clampUnit((enter-.5)/.5)):1-smooth(clampUnit(enter/.5));
  story.style.setProperty('--story-opacity',storyOpacity.toFixed(4));
  story.style.setProperty('--story-rise',`${(y<0?-y*.49:-y*.42).toFixed(2)}px`);
  story.classList.add('is-visible');
 }
 if(active!==activeDesktop) {
  for (const [i,card] of desktopCards.entries()) {
   card.inert=i!==active;
   card.classList.toggle('is-active',i===active);
   if(i===active) card.removeAttribute('aria-hidden'); else card.setAttribute('aria-hidden','true');
   if(i===active) storyPanels[i].removeAttribute('aria-hidden'); else storyPanels[i].setAttribute('aria-hidden','true');
  }
  if(hadFocus) (active<0?(heroCopy.inert?stage.querySelector('nav a'):heroCopy.querySelector('.quiet-link')):desktopCards[active].querySelector('a')).focus({preventScroll:true});
  activeDesktop=active;
 }
 visibleDesktop=nextVisible;
}
let updateQueued=false;
function updateSequence() {
 updateQueued=false;
 if (!journey.classList.contains('is-sequenced')) return;
 const runway=journey.offsetHeight-stage.offsetHeight;
 if (runway<=0) return;
 const distance=Math.min(runway,Math.max(0,-journey.getBoundingClientRect().top));
 const progress=(distance/runway)*4.7;
 if (journey.classList.contains('is-desktop')) {
  const timeline=(distance/runway)*desktopSpan;
  paintDesktopIntro(timeline);
  paintDesktop(Math.max(0,timeline-.89));
 }
 else {const step=Math.floor(progress+.015); change(step,step>index?1:-1);}
}
function queueSequence() {
 if (updateQueued) return;
 updateQueued=true;
 requestAnimationFrame(updateSequence);
}
function setSequenceMode() {
 const desktop=wideSequence.matches && sequencePreference.matches;
 journey.classList.toggle('is-desktop',desktop);
 if(desktop && activeDesktop<0) paintDesktop(0);
 journey.classList.toggle('is-sequenced',sequencePreference.matches);
 if (sequencePreference.matches && stage.offsetHeight>window.innerHeight+4) journey.classList.remove('is-sequenced');
 if (!desktop || !journey.classList.contains('is-sequenced')) heroCopy.inert=false;
 queueSequence();
}
window.addEventListener('scroll',queueSequence,{passive:true});
window.addEventListener('resize',setSequenceMode,{passive:true});
sequencePreference.addEventListener('change',setSequenceMode);
wideSequence.addEventListener('change',setSequenceMode);
setSequenceMode();
if (document.fonts) document.fonts.ready.then(setSequenceMode);

const heroFilm = document.querySelector('#hero-film');
const motionToggle = document.querySelector('#hero-motion-toggle');
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
if (heroFilm && motionToggle && 'IntersectionObserver' in window) {
 const filmFrame = heroFilm.parentElement;
 let inView = false;
 let userPaused = false;
 const showPoster = () => {
  filmFrame.classList.remove('is-playing');
  motionToggle.hidden = true;
 };
 heroFilm.addEventListener('playing', () => {
  if (motionPreference.matches) { heroFilm.pause(); return; }
  filmFrame.classList.add('is-playing');
  motionToggle.hidden = false;
 });
 heroFilm.addEventListener('error', showPoster);
 function updateFilm() {
  motionToggle.textContent = userPaused ? 'Play background video' : 'Pause background video';
  if (motionPreference.matches || userPaused || !inView || document.hidden) {
   heroFilm.pause();
   if (motionPreference.matches) showPoster();
   else if (userPaused) filmFrame.classList.remove('is-playing');
   return;
  }
  if (!heroFilm.getAttribute('src')) heroFilm.src = heroFilm.dataset.src;
  heroFilm.muted = true;
  heroFilm.play().catch(() => {
   if (!userPaused && inView && !document.hidden) showPoster();
  });
 }
 const observer = new IntersectionObserver(entries => {
  const frame = entries[entries.length - 1];
  inView = frame.isIntersecting && frame.intersectionRatio >= .3;
  updateFilm();
 }, {threshold:.3});
 observer.observe(filmFrame);
 motionPreference.addEventListener('change', updateFilm);
 document.addEventListener('visibilitychange', updateFilm);
 motionToggle.addEventListener('click', () => {
  userPaused = !userPaused;
  updateFilm();
 });
}


const portalPanel = document.querySelector('#portal-dialog');
const portalButtons = [...document.querySelectorAll('[data-portal-trigger]')];
if (portalPanel && portalButtons.length) {
 let opener;
 portalButtons.forEach(portalButton => {
  portalButton.hidden = false;
  portalButton.addEventListener('click', () => {
   opener = portalButton;
  if (typeof portalPanel.showModal === 'function') {
   if (!portalPanel.open) portalPanel.showModal();
  } else {
   window.location.assign(portalPanel.querySelector('.portal-roles a').href);
  }
  });
 });
 portalPanel.addEventListener('close', () => opener?.focus());
 portalPanel.addEventListener('click', event => {
  if (event.target !== portalPanel) return;
  const panel = portalPanel.getBoundingClientRect();
  if (event.clientX < panel.left || event.clientX > panel.right ||
      event.clientY < panel.top || event.clientY > panel.bottom) portalPanel.close();
 });
}

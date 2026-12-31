/* verification desk */
document.documentElement.classList.add('js');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(pointer: fine)').matches;
const hasGsap = typeof gsap !== 'undefined';
if (hasGsap && typeof ScrollTrigger !== 'undefined') gsap.registerPlugin(ScrollTrigger);

/* projects data */
const PROJECTS = [
  { no:'01', title:'Send Them a Mission', tag:'Live · EN + Bangla', color:'#7a2e0e',
    en:'Send a friend a secret mission. They complete it and send back photo proof that only the sender can open. Built for Bangladeshi friend groups first, in natural spoken Bangla and English.',
    bn:'বন্ধুকে গোপন মিশন পাঠাও। সে সেটা শেষ করে ছবির প্রমাণ পাঠাবে, যেটা শুধু প্রেরকই খুলতে পারবে। আগে বাংলাদেশের বন্ধুদের জন্য, স্বাভাবিক চলিত বাংলায় আর ইংরেজিতে।',
    factsEn:['Short share link with encrypted proof','Real visitors, sent missions, completions','Daily bug hunts, versioned releases'],
    factsBn:['ছোট শেয়ার লিংক, এনক্রিপ্ট করা প্রমাণ','আসল ভিজিটর, পাঠানো মিশন, সম্পন্ন মিশন','প্রতিদিন বাগ খোঁজা, ভার্সন ধরে রিলিজ'],
    live:'https://shehjadnoor.github.io/send-them-a-mission/', code:'https://github.com/shehjadnoor/send-them-a-mission' },
  { no:'02', title:'PartyDoor', tag:'Live · Party game', color:'#5b21b6',
    en:'A party game pack for friends, cousins and partners. One phone or separate phones joined by a 6-digit code, impostor rounds, truth or dare, in Bangla first.',
    bn:'বন্ধু, কাজিন আর পার্টনারের জন্য পার্টি গেমের প্যাক। এক ফোনে বা আলাদা ফোনে ৬ সংখ্যার কোড দিয়ে যোগ দেওয়া, ইম্পোস্টার রাউন্ড, ট্রুথ অর ডেয়ার, আগে বাংলায়।',
    factsEn:['No app install, plays in the browser','Two-phone rooms by code, no links','Points only where players judge or vote'],
    factsBn:['অ্যাপ ইনস্টল লাগে না, ব্রাউজারেই চলে','কোড দিয়ে দুই ফোনের রুম, লিংক ছাড়া','পয়েন্ট শুধু যেখানে বিচার বা ভোট হয়'],
    live:'https://shehjadnoor.github.io/party-door/', code:'https://github.com/shehjadnoor/party-door' },
  { no:'03', title:'CTF Crypto Solver', tag:'Live · Security tool', color:'#0a4d3a',
    en:'Paste a mystery cipher from a CTF and get ranked decodings instead of guessing one tool at a time. Built for CTF players who are stuck at 2am.',
    bn:'CTF-এর অজানা সাইফার পেস্ট করলেই সাজানো ডিকোডিং পাওয়া যায়, একটা একটা টুল আন্দাজ করতে হয় না। রাত ২টায় আটকে যাওয়া CTF খেলোয়াড়দের জন্য।',
    factsEn:['Detects and ranks likely decodings','Runs fully in the browser','Published and starred on GitHub'],
    factsBn:['সম্ভাব্য ডিকোডিং শনাক্ত করে সাজায়','পুরোপুরি ব্রাউজারে চলে','GitHub-এ প্রকাশিত, স্টার পেয়েছে'],
    live:'https://shehjadnoor.github.io/ctf-crypto-solver/', code:'https://github.com/shehjadnoor/ctf-crypto-solver' },
  { no:'04', title:'Log Error Finder', tag:'Live · Dev tool', color:'#8a5a00',
    en:'Drop in a messy log file and it surfaces the errors that matter, grouped and readable, instead of a wall of text.',
    bn:'এলোমেলো লগ ফাইল দিলেই গুরুত্বপূর্ণ এররগুলো গুছিয়ে পড়ার মতো করে দেখায়, টেক্সটের দেয়ালের বদলে।',
    factsEn:['Groups repeated errors together','Readable output for quick triage','No upload, files stay on device'],
    factsBn:['একই এরর একসঙ্গে গুছিয়ে দেখায়','দ্রুত বোঝার মতো আউটপুট','আপলোড নেই, ফাইল ডিভাইসেই থাকে'],
    live:'https://shehjadnoor.github.io/log-error-finder/', code:'https://github.com/shehjadnoor/log-error-finder' },
  { no:'05', title:'Huffman Coding Visualizer', tag:'Live · Learning tool', color:'#1d4e89',
    en:'Watch Huffman coding build its tree step by step. My most-starred repository, made so the algorithm finally clicks.',
    bn:'Huffman coding কীভাবে ধাপে ধাপে ট্রি বানায়, চোখে দেখো। আমার সবচেয়ে বেশি স্টার পাওয়া রিপোজিটরি, অ্যালগরিদমটা যেন শেষমেশ মাথায় ঢোকে।',
    factsEn:['Step-by-step tree construction','Most-starred project on my GitHub','Built for classmates first'],
    factsBn:['ধাপে ধাপে ট্রি তৈরি','আমার GitHub-এ সবচেয়ে বেশি স্টার','আগে সহপাঠীদের জন্য বানানো'],
    live:'https://shehjadnoor.github.io/Huffman-Coding-Visualizer/', code:'https://github.com/shehjadnoor/Huffman-Coding-Visualizer' },
];

let lang = 'en';
const list = document.getElementById('project-list');
function renderProjects(){
  list.innerHTML = PROJECTS.map((p,i)=>`
  <article class="project" data-i="${i}">
    <button class="project-head" type="button" aria-expanded="false">
      <span class="p-no">${p.no}</span>
      <span class="p-title">${p.title}</span>
      <span class="p-tag">${p.tag}</span>
      <span class="p-plus" aria-hidden="true">+</span>
    </button>
    <div class="project-body"><div class="project-inner">
      <div><p>${lang==='bn'?p.bn:p.en}</p>
        <div class="p-links">
          <a href="${p.live}" target="_blank" rel="noopener noreferrer">${lang==='bn'?'লাইভ দেখো ↗':'Open live site ↗'}</a>
          <a href="${p.code}" target="_blank" rel="noopener noreferrer">${lang==='bn'?'কোড দেখো ↗':'View code ↗'}</a>
        </div>
      </div>
      <ul class="p-facts">${(lang==='bn'?p.factsBn:p.factsEn).map(f=>`<li>${f}</li>`).join('')}</ul>
    </div></div>
  </article>`).join('');
  bindProjects();
}
function bindProjects(){
  document.querySelectorAll('.project').forEach(el=>{
    const head = el.querySelector('.project-head');
    const body = el.querySelector('.project-body');
    head.addEventListener('click', ()=>{
      const open = el.classList.contains('open');
      document.querySelectorAll('.project.open').forEach(o=>{
        o.classList.remove('open');
        o.querySelector('.project-head').setAttribute('aria-expanded','false');
        animateHeight(o.querySelector('.project-body'), 0);
      });
      if(!open){
        el.classList.add('open');
        head.setAttribute('aria-expanded','true');
        animateHeight(body, body.scrollHeight);
      }
      setTimeout(()=>{ if(window.ScrollTrigger) ScrollTrigger.refresh(); }, 650);
    });
    /* floating preview */
    if(finePointer && !reduced){
      const prev = document.getElementById('preview');
      const inner = document.getElementById('preview-inner');
      const p = PROJECTS[+el.dataset.i];
      head.addEventListener('pointerenter', ()=>{
        inner.style.background = p.color;
        inner.innerHTML = `<div><small>${p.tag}</small><b>${p.title}</b></div>`;
        prev.classList.add('show');
        cursorLabel(lang==='bn'?'খোলো':'Open');
      });
      head.addEventListener('pointerleave', ()=>{ prev.classList.remove('show'); cursorLabel(''); });
    }
  });
}
function animateHeight(el, to){
  if(hasGsap && !reduced) gsap.to(el, {height: to, duration:.65, ease:'expo.out'});
  else el.style.height = to ? 'auto' : '0px';
}
renderProjects();

/* cursor */
const cursor = document.getElementById('cursor');
const cursorText = document.getElementById('cursor-label');
function cursorLabel(t){
  cursorText.textContent = t;
  cursor.classList.toggle('big', !!t);
}
if(finePointer && !reduced){
  let cx=innerWidth/2, cy=innerHeight/2, tx=cx, ty=cy;
  addEventListener('pointermove', e=>{ tx=e.clientX; ty=e.clientY;
    const prev=document.getElementById('preview');
    prev.style.left = e.clientX+'px'; prev.style.top = e.clientY+'px';
  });
  (function loop(){ cx+=(tx-cx)*.16; cy+=(ty-cy)*.16;
    cursor.style.left=cx+'px'; cursor.style.top=cy+'px';
    requestAnimationFrame(loop); })();
}

/* magnetic buttons */
if(finePointer && !reduced){
  document.querySelectorAll('.magnetic').forEach(b=>{
    b.addEventListener('pointermove', e=>{
      const r=b.getBoundingClientRect();
      b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.22}px,${(e.clientY-r.top-r.height/2)*.32}px)`;
    });
    b.addEventListener('pointerleave', ()=>{ b.style.transition='transform .5s cubic-bezier(.16,1,.3,1)'; b.style.transform=''; setTimeout(()=>b.style.transition='',500); });
  });
}

/* verify live sites: real checks */
const verifyBtn = document.getElementById('verify-btn');
async function verifySites(){
  const items = [...document.querySelectorAll('#verify-panel li')];
  verifyBtn.disabled = true;
  let live = 0;
  for(const li of items){
    const state = li.querySelector('.v-state');
    state.className = 'v-state checking';
    state.textContent = lang==='bn' ? 'যাচাই হচ্ছে…' : 'checking…';
    const t0 = performance.now();
    try{
      const ctrl = new AbortController();
      const timer = setTimeout(()=>ctrl.abort(), 6000);
      await fetch(li.dataset.url, {mode:'no-cors', signal:ctrl.signal, cache:'no-store'});
      clearTimeout(timer);
      const ms = Math.round(performance.now()-t0);
      state.className = 'v-state live';
      state.textContent = (lang==='bn'?'লাইভ ✓ ':'live ✓ ') + ms + 'ms';
      live++;
    }catch(e){
      state.className = 'v-state down';
      state.textContent = lang==='bn' ? 'সাড়া নেই ✗' : 'no response ✗';
    }
  }
  verifyBtn.querySelector('span').textContent =
    lang==='bn' ? `${live}/${items.length} লাইভ যাচাই হয়েছে` : `Verified ${live}/${items.length} live`;
  verifyBtn.disabled = false;
}
verifyBtn.addEventListener('click', verifySites);

/* language toggle */
const langBtn = document.getElementById('lang-btn');
function setLang(next){
  lang = next;
  document.body.classList.toggle('bn', lang==='bn');
  document.documentElement.lang = lang==='bn' ? 'bn' : 'en';
  langBtn.textContent = lang==='bn' ? 'EN' : 'বাংলা';
  document.querySelectorAll('[data-en]').forEach(el=>{
    el.textContent = lang==='bn' ? el.dataset.bn : el.dataset.en;
  });
  splitStatement();
  renderProjects();
  try{ localStorage.setItem('sn-lang', lang); }catch(e){}
}
langBtn.addEventListener('click', ()=> setLang(lang==='bn' ? 'en' : 'bn'));

/* clock, chattogram */
function tickClock(){
  const t = new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Dhaka',hour:'2-digit',minute:'2-digit'});
  document.getElementById('clock').textContent = t + ' BST';
  document.getElementById('footer-clock').textContent = 'Chattogram ' + t + ' BST';
}
tickClock(); setInterval(tickClock, 20000);
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('print-btn').addEventListener('click', ()=> window.print());

/* copy email */
document.getElementById('copy-mail').addEventListener('click', async function(){
  const span = this.querySelector('span');
  try{ await navigator.clipboard.writeText('shehjadnoor47@gmail.com');
    span.textContent = lang==='bn' ? 'কপি হয়েছে ✓' : 'Copied ✓';
  }catch(e){ span.textContent = 'shehjadnoor47@gmail.com'; }
  setTimeout(()=>{ span.textContent = lang==='bn' ? 'ইমেইল কপি করো' : 'Copy email'; }, 2200);
});

/* scramble headings */
const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/@';
document.querySelectorAll('.scramble').forEach(el=>{
  let busy=false;
  const run=()=>{
    if(busy || reduced) return; busy=true;
    const target = el.dataset.text; let i=0;
    const iv=setInterval(()=>{
      el.textContent = target.split('').map((c,j)=> c===' '?' ':(j<i?c:CHARS[Math.random()*CHARS.length|0])).join('');
      i+=.6;
      if(i>target.length){ clearInterval(iv); el.textContent=target; busy=false; }
    },36);
  };
  el.addEventListener('pointerenter', run);
});

/* statement word split */
function splitStatement(){
  const el = document.getElementById('statement-text');
  const text = lang==='bn' ? el.dataset.bn : el.dataset.en;
  el.innerHTML = text.split(' ').map(w=>`<span class="w">${w}</span>`).join(' ');
  if(hasGsap && window.ScrollTrigger && !reduced){
    gsap.to('#statement-text .w', {opacity:1, stagger:.06, ease:'none',
      scrollTrigger:{trigger:el, start:'top 78%', end:'bottom 45%', scrub:.6}});
  } else {
    el.querySelectorAll('.w').forEach(w=>w.style.opacity=1);
  }
}

/* ink canvas: quiet field that follows the pointer */
(function ink(){
  const cv = document.getElementById('ink');
  if(!cv || reduced) return;
  const ctx = cv.getContext('2d');
  let w,h, mx=.7,my=.35, px=mx,py=my, t=0;
  function size(){ w=cv.width=cv.offsetWidth; h=cv.height=cv.offsetHeight; }
  size(); addEventListener('resize', size);
  cv.parentElement.addEventListener('pointermove', e=>{
    const r=cv.getBoundingClientRect();
    mx=(e.clientX-r.left)/r.width; my=(e.clientY-r.top)/r.height;
  });
  (function draw(){
    t+=.006; px+=(mx-px)*.04; py+=(my-py)*.04;
    ctx.clearRect(0,0,w,h);
    /* dot grid */
    ctx.fillStyle='rgba(16,24,40,.14)';
    const gap=34;
    for(let x=gap;x<w;x+=gap) for(let y=gap;y<h;y+=gap){
      const dx=x-px*w, dy=y-py*h, d=Math.hypot(dx,dy);
      const r = d<190 ? 1+2.6*(1-d/190) : 1.1;
      ctx.beginPath(); ctx.arc(x,y,r,0,7); ctx.fill();
    }
    /* soft green wash at pointer */
    const g=ctx.createRadialGradient(px*w,py*h,0,px*w,py*h,340);
    g.addColorStop(0,'rgba(10,122,66,.13)'); g.addColorStop(1,'rgba(10,122,66,0)');
    ctx.fillStyle=g; ctx.fillRect(0,0,w,h);
    requestAnimationFrame(draw);
  })();
})();

/* topbar hide on scroll down, progress bar */
let lastY=0;
addEventListener('scroll', ()=>{
  const y=scrollY, bar=document.getElementById('topbar');
  bar.classList.toggle('scrolled', y>10);
  bar.classList.toggle('hide', y>420 && y>lastY);
  lastY=y;
  const max=document.documentElement.scrollHeight-innerHeight;
  document.getElementById('progress').style.width=(max? y/max*100:0)+'%';
},{passive:true});

/* motion: lenis + gsap, one clock */
let lenis=null;
if(hasGsap && !reduced && typeof Lenis!=='undefined'){
  lenis = new Lenis({duration:1.15, smoothWheel:true});
  lenis.on('scroll', ()=>{ if(window.ScrollTrigger) ScrollTrigger.update(); });
  gsap.ticker.add(t=> lenis.raf(t*1000));
  gsap.ticker.lagSmoothing(0);
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', e=>{
      const target=document.querySelector(a.getAttribute('href'));
      if(target){ e.preventDefault(); lenis.scrollTo(target,{offset:-70}); }
    });
  });
}
function intro(){
  if(!hasGsap || reduced){
    document.querySelectorAll('.reveal,.mask-in').forEach(el=>{el.style.opacity=1;el.style.transform='none';});
    return;
  }
  const tl=gsap.timeline({defaults:{ease:'expo.out'}});
  tl.to('.mask-in',{y:0,duration:1.1,stagger:.13})
    .to('.hero .reveal',{opacity:1,y:0,duration:.9,stagger:.09},'-=.7');
}
if(hasGsap && window.ScrollTrigger && !reduced){
  gsap.utils.toArray('.section .reveal, .statement .stat').forEach(el=>{
    gsap.to(el,{opacity:1,y:0,duration:.9,ease:'expo.out',
      scrollTrigger:{trigger:el,start:'top 88%'}});
  });
  /* counters */
  document.querySelectorAll('[data-count]').forEach(el=>{
    const end=+el.dataset.count, obj={v:0};
    gsap.to(obj,{v:end,duration:1.4,ease:'power2.out',
      scrollTrigger:{trigger:el,start:'top 90%'},
      onUpdate:()=> el.textContent=Math.round(obj.v)});
  });
  /* hero photo parallax */
  gsap.to('.hero-photo',{y:-36,rotate:0,ease:'none',
    scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:.6}});
  /* footer name slide */
  gsap.from('.footer-name',{xPercent:6,ease:'none',
    scrollTrigger:{trigger:'footer',start:'top bottom',end:'bottom bottom',scrub:.6}});
} else {
  document.querySelectorAll('.reveal').forEach(el=>{el.style.opacity=1;el.style.transform='none';});
  document.querySelectorAll('[data-count]').forEach(el=> el.textContent=el.dataset.count);
}
splitStatement();
try{ const saved=localStorage.getItem('sn-lang'); if(saved==='bn') setLang('bn'); }catch(e){}

/* loader: decode, then curtain into hero */
(function loader(){
  const el=document.getElementById('loader');
  const name=document.getElementById('loader-name');
  const fill=document.getElementById('loader-fill');
  const status=document.getElementById('loader-status');
  let seen=false;
  try{ seen=sessionStorage.getItem('sn-seen')==='1'; }catch(e){}
  if(reduced || seen){ el.remove(); intro(); return; }
  const target='SHEHJAD NOOR'; let i=0;
  const iv=setInterval(()=>{
    name.textContent=target.split('').map((c,j)=> c===' '?' ':(j<i?c:CHARS[Math.random()*CHARS.length|0])).join('');
    fill.style.width=Math.min(100, i/target.length*100)+'%';
    i+=.55;
    if(i>target.length){
      clearInterval(iv); name.textContent=target; fill.style.width='100%';
      status.textContent='CLAIMS ON FILE ✓';
      try{ sessionStorage.setItem('sn-seen','1'); }catch(e){}
      setTimeout(()=>{ el.classList.add('done'); intro(); setTimeout(()=>el.remove(),900); }, 260);
    }
  },42);
  /* never trap the visitor */
  setTimeout(()=>{ if(document.body.contains(el)){ el.classList.add('done'); intro(); setTimeout(()=>el.remove(),900);} }, 2600);
})();

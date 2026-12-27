// ===== EDIT THESE =====
const START_AT = 0;   // second of the song where music should start
const TYPED_TEXT = "I know I'm late again, but my love for you is never late. You are my everything, Didduuu.";

const QA = [
 ["Are you mad at me? 😠","A little? A lot? I know. You were worried and I disappeared. I'm sorry, my Didduuu."],
 ["Why do I come late some days?","College hours eat me alive. Some days I reach late, some days I can't reach at all. It's never because I don't want to be there with you."],
 ["Do I miss tuition with you?","Every single day I'm not there. The class feels incomplete without my partner in crime."],
 ["Who is my everything?","YOU. Just you. No debate. 😌"],
 ["Will I ever leave you alone?","Never. I'm clingy for life. You can't get rid of me, sorry not sorry. 🥰"],
 ["Do you deserve the best birthday?","Yes, always. Even a belated one comes with a full heart. 🎂"]
];
const LETTERS = [
 {t:"For my Didduuu 💖", b:"Dear Didduuu,\n\nHappy belated birthday! I'm sorry the wish came after the day, but you were in my heart on 23rd December and every day before and after it.\n\nYou have stood by my side in my ups and in my lows. When I was happy you celebrated louder than me, and when I broke you held me together. I don't have enough words, but you are my everything.\n\nLove,\nYour forever clingy one"},
 {t:"About tuition 📚", b:"Dear Didduuu,\n\nI know I come late some days and on some days I don't come at all. College hours are draining me and I feel so tired. I also know you worry and get mad at me, and honestly it shows how much you care.\n\nPlease know I never skip because of you. I miss sitting next to you, the stupid jokes and the whispers. I'll try my best to come more often, and on the days I can't, please don't think I forgot you. 🥺\n\nSorry, and thank you for waiting for me."},
 {t:"A little hug 🤍", b:"Dear Didduuu,\n\nI know how much you lost when you lost your dad, and how strong you have been since. I can't fill that place, nobody can. But I will always be here for you, whether you want to laugh, cry or just sit quietly.\n\nI'm sure he is so proud of you, wherever he is. You are brave, kind and loved more than you know.\n\nYou are never alone, Didduuu. Not as long as I'm here. 🤗"},
 {t:"Birthday wishes 🎁", b:"May this year give you every smile you give to others. May your dreams come true, your worries go away, and may you always have someone to annoy at tuition (me).\n\nBelated Happy Birthday, Didduuuuuu! 🎉"}
];

// ===== File finder: tries your names first, then common alternatives, in images/, music/ and main folder =====
function candidates(name, folder){
  const base = name.replace(/(\.jpg\.jpeg|\.jpg|\.jpeg|\.png|\.mp3\.mp3|\.mp3)$/i,'');
  const exts = folder==='music' ? ['.mp3.mp3','.mp3','.m4a','.wav'] : ['.jpg.jpeg','.jpg','.jpeg','.png','.jpg.jpg','.JPG','.JPEG'];
  const out=[];
  [folder+'/',''].forEach(p=>exts.forEach(e=>out.push(p+base+e)));
  return out;
}
function tryLoad(el, list, onOk){
  let i=0;
  (function next(){
    if(i>=list.length) return;
    el.onerror = ()=>{ next(); };
    el.onloadeddata = el.onload = ()=>{ onOk&&onOk(); };
    el.src = list[i++];
  })();
}
document.querySelectorAll('img[data-name]').forEach(img=>{
  tryLoad(img, candidates(img.dataset.name,'images'), ()=>img.parentElement.classList.add('ok'));
});
const song = document.getElementById('song');
const songList = candidates('song.mp3.mp3','music');
let si=0;
function loadSong(){ if(si<songList.length){ song.src=songList[si++]; song.load(); } }
song.onerror = loadSong; loadSong();

// ===== Intro + music =====
const musicBtn = document.getElementById('musicBtn');
document.getElementById('envelope').onclick = () => {
  document.getElementById('intro').classList.add('hidden');
  document.getElementById('site').classList.remove('hidden');
  document.body.classList.add('opened');
  try{ song.currentTime = START_AT; }catch(e){}
  song.play().then(()=>musicBtn.classList.add('on')).catch(()=>{});
  burst(); revealOnScroll(); typeWriter();
};
musicBtn.onclick = () => {
  if(song.paused){ song.play(); musicBtn.classList.add('on'); }
  else { song.pause(); musicBtn.classList.remove('on'); }
};
function typeWriter(){
  const el=document.getElementById('typed'); let i=0;
  setTimeout(function t(){ if(i<=TYPED_TEXT.length){ el.textContent=TYPED_TEXT.slice(0,i++); setTimeout(t,55);} },3500);
}

// ===== Q&A =====
const qa = document.getElementById('qa');
QA.forEach(([q,a])=>{
  const d=document.createElement('div'); d.className='q reveal';
  d.innerHTML=`<b>${q}</b><div class="a">${a}</div>`;
  d.onclick=()=>{ d.classList.toggle('open'); if(d.classList.contains('open')) hearts(8); };
  qa.appendChild(d);
});
// ===== Letters =====
const modal=document.getElementById('modal');
LETTERS.forEach(l=>{
  const d=document.createElement('div'); d.className='letter reveal';
  d.innerHTML=`<div><span>💌</span>${l.t}</div>`;
  d.onclick=()=>{ document.getElementById('mTitle').textContent=l.t; document.getElementById('mBody').textContent=l.b; modal.classList.remove('hidden'); hearts(14); };
  document.getElementById('letters').appendChild(d);
});
document.getElementById('close').onclick=()=>modal.classList.add('hidden');
modal.onclick=e=>{ if(e.target===modal) modal.classList.add('hidden'); };

// ===== Forgive buttons =====
const noBtn=document.getElementById('no'), yesBtn=document.getElementById('yes');
function dodge(){ noBtn.style.position='relative'; noBtn.style.left=(Math.random()*220-110)+'px'; noBtn.style.top=(Math.random()*70-35)+'px'; }
noBtn.onmouseover=dodge; noBtn.onclick=dodge; noBtn.ontouchstart=e=>{e.preventDefault();dodge();};
yesBtn.onclick=()=>{
  document.getElementById('final').textContent="Thank you, Didduuu!\nI love you the most. See you at tuition 💖";
  noBtn.classList.add('hidden'); burst(); hearts(50);
};

// ===== Scroll reveal =====
function revealOnScroll(){
  const io=new IntersectionObserver(es=>es.forEach(x=>{ if(x.isIntersecting) x.target.classList.add('show'); }),{threshold:.15});
  document.querySelectorAll('.reveal').forEach(e=>io.observe(e));
}

// ===== Dreamy background: bokeh + stars =====
const bg=document.getElementById('bg'), b=bg.getContext('2d');
const cv=document.getElementById('fx'), ctx=cv.getContext('2d');
function size(){ bg.width=cv.width=innerWidth; bg.height=cv.height=innerHeight; } size(); onresize=size;
const orbs=Array.from({length:38},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*50+14,s:Math.random()*.4+.1,h:[330,280,40,300][Math.floor(Math.random()*4)],p:Math.random()*6}));
const stars=Array.from({length:120},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.4+.3,p:Math.random()*6}));
let tick=0;
function drawBg(){
  tick+=.02; b.clearRect(0,0,bg.width,bg.height);
  stars.forEach(s=>{ b.globalAlpha=.4+.6*Math.abs(Math.sin(tick+s.p)); b.fillStyle='#fff'; b.beginPath(); b.arc(s.x,s.y,s.r,0,7); b.fill(); });
  orbs.forEach(o=>{
    o.y-=o.s; o.x+=Math.sin(tick+o.p)*.3; if(o.y<-80){ o.y=innerHeight+80; o.x=Math.random()*innerWidth; }
    const g=b.createRadialGradient(o.x,o.y,0,o.x,o.y,o.r);
    g.addColorStop(0,`hsla(${o.h},90%,75%,.35)`); g.addColorStop(1,`hsla(${o.h},90%,75%,0)`);
    b.globalAlpha=1; b.fillStyle=g; b.beginPath(); b.arc(o.x,o.y,o.r,0,7); b.fill();
  });
  requestAnimationFrame(drawBg);
}
drawBg();

// ===== Confetti + hearts + sparkles =====
let ps=[];
function burst(){ for(let i=0;i<180;i++) ps.push({x:innerWidth/2,y:innerHeight/2,vx:(Math.random()-.5)*18,vy:(Math.random()-.8)*18,c:`hsl(${Math.random()*360},90%,70%)`,s:Math.random()*8+4,g:.28,life:160}); }
function hearts(n){ for(let i=0;i<n;i++) ps.push({x:Math.random()*innerWidth,y:innerHeight+10,vx:(Math.random()-.5)*2,vy:-(Math.random()*3+1.5),h:['💖','✨','🌸','💗'][Math.floor(Math.random()*4)],s:Math.random()*22+16,g:0,life:330}); }
setInterval(()=>{ if(!document.getElementById('site').classList.contains('hidden')) hearts(1); },700);
addEventListener('mousemove',e=>{ ps.push({x:e.clientX,y:e.clientY,vx:(Math.random()-.5),vy:Math.random()*-1,h:'✨',s:12,g:0,life:40}); });
(function loop(){
  ctx.clearRect(0,0,cv.width,cv.height);
  ps=ps.filter(p=>p.life-->0);
  ps.forEach(p=>{
    p.x+=p.vx; p.y+=p.vy; p.vy+=p.g;
    if(p.h){ ctx.font=p.s+'px serif'; ctx.fillText(p.h,p.x,p.y); } else { ctx.fillStyle=p.c; ctx.fillRect(p.x,p.y,p.s,p.s*.6); }
  });
  requestAnimationFrame(loop);
})();

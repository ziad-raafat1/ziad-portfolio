const $ = (s, p=document) => p.querySelector(s);
const $$ = (s, p=document) => [...p.querySelectorAll(s)];

const preloader = $('#preloader');
const bar = $('.boot-bar span');
const percent = $('.boot-percent');
let progress = 0;
const bootTimer = setInterval(() => {
  progress += Math.floor(Math.random()*10)+4;
  if(progress >= 100){
    progress = 100; clearInterval(bootTimer);
    setTimeout(() => {
      preloader.style.opacity = '0';
      preloader.style.transition = 'opacity .6s ease';
      setTimeout(() => {
        preloader.remove();
        showTerminal();
      }, 650);
    }, 250);
  }
  bar.style.width = progress + '%';
  percent.textContent = progress + '%';
}, 80);

function showTerminal(){
  const overlay = $('#terminalIntro');
  overlay.classList.add('show');
  const lines = [
    '> Initializing ZIAD_OS...',
    '> Loading developer profile...',
    '> Loading AI modules...',
    '> Loading featured project...',
    '> Verifying access credentials...',
    '> ACCESS GRANTED.'
  ];
  const body = $('#terminalText');
  let i=0;
  function next(){
    if(i >= lines.length){
      setTimeout(()=>{ overlay.style.opacity='0'; overlay.style.transition='opacity .7s'; setTimeout(()=>overlay.remove(),700); },700);
      return;
    }
    const p=document.createElement('div');
    p.textContent=lines[i];
    if(lines[i].includes('GRANTED')) p.className='red';
    body.appendChild(p);
    i++;
    setTimeout(next, 430);
  }
  next();
}

const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if(e.isIntersecting) e.target.classList.add('in-view');
  });
},{threshold:.15});
$$('.reveal, .skill-card, .learning-card').forEach(el=>observer.observe(el));

const menuBtn = $('.menu-btn'), mobileNav = $('.mobile-nav');
menuBtn.addEventListener('click', ()=>mobileNav.classList.toggle('open'));
$$('.mobile-nav a').forEach(a=>a.addEventListener('click',()=>mobileNav.classList.remove('open')));

const backTop = $('#backTop');
window.addEventListener('scroll',()=>{
  backTop.classList.toggle('show', window.scrollY > 600);
});
backTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

const tilt = $('.tilt');
if(tilt && matchMedia('(pointer:fine)').matches){
  tilt.addEventListener('mousemove', e=>{
    const r=tilt.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
    tilt.style.transform=`perspective(1000px) rotateX(${-y*4}deg) rotateY(${x*5}deg)`;
  });
  tilt.addEventListener('mouseleave',()=>tilt.style.transform='');
}
$$('.magnetic').forEach(btn=>{
  btn.addEventListener('mousemove',e=>{
    if(btn.classList.contains('disabled-link')) return;
    const r=btn.getBoundingClientRect();
    btn.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.12}px, ${(e.clientY-r.top-r.height/2)*.12}px)`;
  });
  btn.addEventListener('mouseleave',()=>btn.style.transform='');
});

const particleBox=$('.particles');
for(let i=0;i<22;i++){
  const p=document.createElement('i'); p.className='particle';
  p.style.left=Math.random()*100+'%'; p.style.top=(50+Math.random()*60)+'%';
  p.style.animationDuration=(8+Math.random()*12)+'s'; p.style.animationDelay=(-Math.random()*12)+'s';
  particleBox.appendChild(p);
}

let soundOn = true;
const soundToggle = $('#soundToggle');
function beep(freq=440,duration=.035){
  if(!soundOn) return;
  try{
    const C=window.AudioContext||window.webkitAudioContext, ctx=new C();
    const o=ctx.createOscillator(), g=ctx.createGain();
    o.frequency.value=freq; o.type='sine'; g.gain.value=.018;
    o.connect(g);g.connect(ctx.destination);o.start();
    setTimeout(()=>{o.stop();ctx.close()},duration*1000);
  }catch{}
}
soundToggle.addEventListener('click',()=>{soundOn=!soundOn;soundToggle.textContent=soundOn?'🔊':'🔇'});
$$('.btn, .desktop-nav a, .mobile-nav a, .certificate-card').forEach(el=>el.addEventListener('mouseenter',()=>beep(650,.025)));
$$('.btn, .desktop-nav a, .mobile-nav a, .certificate-card').forEach(el=>el.addEventListener('click',()=>beep(330,.04)));

$('#contactForm').addEventListener('submit', e=>{
  e.preventDefault();
  const data=new FormData(e.currentTarget);
  const subject=encodeURIComponent('Portfolio Contact — '+data.get('name'));
  const body=encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`);
  window.location.href=`mailto:zeyad.rafaat010@gmail.com?subject=${subject}&body=${body}`;
  $('#formNote').textContent='Opening your email client...';
});

document.addEventListener('contextmenu',()=>{}); // intentionally no custom restrictions

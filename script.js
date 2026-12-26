const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const root=document.documentElement, links=$('#links'), menu=$('#menu');

$('#theme').onclick=()=>{
  const t=root.dataset.theme==='light'?'dark':'light';
  root.dataset.theme=t;
  try{localStorage.setItem('theme',t)}catch(e){}
};

const setMenu=open=>{links.classList.toggle('open',open);menu.setAttribute('aria-expanded',open)};
menu.onclick=()=>setMenu(!links.classList.contains('open'));
$$('#links a').forEach(a=>a.onclick=()=>setMenu(false));

$$('.filters button').forEach(b=>b.onclick=()=>{
  $$('.filters button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});
  $$('[data-cat]').forEach(c=>{c.hidden=b.dataset.f!=='all'&&c.dataset.cat!==b.dataset.f;c.classList.add('show')});
});

if('IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target)}}));
  $$('.reveal').forEach(el=>io.observe(el));
  const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('#links a').forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-40% 0px -55% 0px'});
  $$('section[id]').forEach(s=>spy.observe(s));
}else $$('.reveal').forEach(el=>el.classList.add('show'));

addEventListener('scroll',()=>{
  const max=root.scrollHeight-innerHeight;
  $('#bar').style.width=(max>0?scrollY/max*100:0)+'%';
  $('#up').classList.toggle('show',scrollY>500);
},{passive:true});

$$('.card').forEach(c=>c.addEventListener('pointermove',e=>{
  const r=c.getBoundingClientRect();
  c.style.setProperty('--x',e.clientX-r.left+'px');
  c.style.setProperty('--y',e.clientY-r.top+'px');
}));

if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const words=['Accountant','Developer','Tally ERP / TallyPrime','PHP & MySQL','Python Programming'], out=$('#typed');
  let w=0,n=0,dir=1;
  (function type(){
    n+=dir; out.textContent=words[w].slice(0,n)||'\u00a0';
    let wait=dir>0?90:45;
    if(n===words[w].length){dir=-1;wait=1500}
    else if(n===0){dir=1;w=(w+1)%words.length}
    setTimeout(type,wait);
  })();
}

$('#copy').onclick=async e=>{
  const b=e.target;
  try{await navigator.clipboard.writeText(b.dataset.email);b.textContent='Copied'}
  catch(err){b.textContent=b.dataset.email}
  setTimeout(()=>b.textContent='Copy email',2500);
};
$('#year').textContent=new Date().getFullYear();

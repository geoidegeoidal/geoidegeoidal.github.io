// Shared behaviour of the atlas pages: reveals, section nav, carousel, contact form, motion preference.
(function(){
  const root=document.documentElement;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches||root.classList.contains('no-motion');
  // reveal on enter
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});
  document.querySelectorAll('[data-r]').forEach(e=>io.observe(e));
  // statement lights up word by word with the scroll
  const st=document.getElementById('state'), ws=st?[...st.children]:[];
  // section nav
  const nav=document.querySelector('.nav2'), film=document.querySelector('.film');
  const links=film?[...nav.querySelectorAll('.links a[href^="#"]')]:[];
  const secs=links.map(a=>document.querySelector(a.getAttribute('href')));
  // reading progress on articles
  const bar=document.querySelector('.readbar'), art=document.querySelector('article');
  const onScroll=()=>{
    if(film)nav.classList.toggle('show',film.getBoundingClientRect().bottom<60);
    if(bar&&art){const r=art.getBoundingClientRect();bar.style.transform='scaleX('+Math.min(1,Math.max(0,(innerHeight*.5-r.top)/r.height))+')'}
    if(st){const r=st.getBoundingClientRect(),p=reduce?1:Math.min(1,Math.max(0,(innerHeight*.86-r.top)/(innerHeight*.5)));const n=Math.round(p*ws.length);ws.forEach((w,i)=>w.classList.toggle('lit',i<n))}
    let cur=-1;secs.forEach((s,i)=>{if(s&&s.getBoundingClientRect().top<innerHeight*.4)cur=i});
    links.forEach((a,i)=>{if(i===cur)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
  };
  addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();
  // ConMapas carousel
  const strip=document.querySelector('.strip'), cc=document.querySelector('.cc');
  if(strip&&cc){
    const sh=[...strip.querySelectorAll('.sheet')], ticks=[...cc.querySelectorAll('[data-go]')], [prev,next]=cc.querySelectorAll('[data-dir]'), cn=cc.querySelector('.cn'), ck=cc.querySelector('.ck');
    cc.hidden=false; let act=-1;
    const pad=()=>parseFloat(getComputedStyle(strip).paddingLeft)||0;
    const nearest=()=>{ if(strip.scrollLeft>=strip.scrollWidth-strip.clientWidth-2)return sh.length-1; let b=0,bd=1e9; sh.forEach((e,i)=>{const d=Math.abs(e.offsetLeft-pad()-strip.scrollLeft);if(d<bd){bd=d;b=i}}); return b };
    const sync=()=>{ const n=nearest(); if(n===act)return; act=n;
      sh.forEach((e,i)=>e.classList.toggle('act',i===n)); ticks.forEach((t,i)=>{i===n?t.setAttribute('aria-current','true'):t.removeAttribute('aria-current')});
      cn.textContent=String(n+1).padStart(2,'0'); ck.textContent=sh[n].dataset.k; prev.disabled=n===0; next.disabled=n===sh.length-1 };
    const go=i=>{ i=Math.max(0,Math.min(sh.length-1,i)); strip.scrollTo({left:sh[i].offsetLeft-pad(),behavior:reduce?'auto':'smooth'}) };
    let tick=0; strip.addEventListener('scroll',()=>{if(!tick)tick=requestAnimationFrame(()=>{tick=0;sync()})},{passive:true});
    ticks.forEach(t=>t.addEventListener('click',()=>go(+t.dataset.go)));
    prev.addEventListener('click',()=>go(act-1)); next.addEventListener('click',()=>go(act+1));
    strip.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(act+1)}else if(e.key==='ArrowLeft'){e.preventDefault();go(act-1)}});
    let d=null; // mouse drag; touch keeps native scrolling
    strip.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0)d={x:e.clientX,l:strip.scrollLeft,moved:false,id:e.pointerId}});
    strip.addEventListener('pointermove',e=>{if(!d)return;const dx=e.clientX-d.x;if(!d.moved&&Math.abs(dx)>5){d.moved=true;strip.classList.add('dragging');strip.setPointerCapture(d.id)}if(d.moved)strip.scrollLeft=d.l-dx});
    const up=e=>{if(!d)return;const moved=d.moved,dx=e.clientX-d.x;d=null;strip.classList.remove('dragging');
      if(moved){const n=nearest();go(Math.abs(dx)>60&&n===act?act+(dx<0?1:-1):n)}
      else{const f=e.target.closest&&e.target.closest('.sheet');if(f&&sh.indexOf(f)!==act)go(sh.indexOf(f))}};
    strip.addEventListener('pointerup',up); strip.addEventListener('pointercancel',()=>{d=null;strip.classList.remove('dragging')});
    sync(); addEventListener('resize',()=>{act=-1;sync()});
  }
  // contact form: same behaviour as the live site, works as a plain POST without JS
  const form=document.querySelector('#contacto form');
  if(form)form.addEventListener('submit',async ev=>{ev.preventDefault();const b=form.querySelector('[type=submit]'),st=document.getElementById('form-status');b.disabled=true;st.textContent='Enviando tu mensaje…';const c=new AbortController(),to=setTimeout(()=>c.abort(),20000);
    try{const r=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'},signal:c.signal});if(!r.ok)throw new Error('failed');st.textContent='Gracias. Tu mensaje se envió correctamente.';form.reset()}
    catch(e){st.textContent='No pudimos confirmar el envío. Tus datos siguen aquí; puedes reintentar o escribirme por correo.'}
    finally{clearTimeout(to);b.disabled=false}});
  // pause motion: stored locally under the same key the classic site used
  const mt=document.getElementById('motion-toggle');
  if(mt){const off=root.classList.contains('no-motion');mt.hidden=false;mt.textContent=off?'Activar movimiento':'Pausar movimiento';mt.setAttribute('aria-pressed',String(off));
    mt.addEventListener('click',()=>{try{localStorage.setItem('portfolio-motion',off?'on':'off')}catch(e){}location.reload()})}
  // Santiago local time
  const clock=document.getElementById('clock');
  if(clock){const f=new Intl.DateTimeFormat('es-CL',{hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZone:'America/Santiago'});const tick=()=>{clock.textContent=f.format(new Date())+' hora local'};tick();setInterval(tick,30000)}
})();

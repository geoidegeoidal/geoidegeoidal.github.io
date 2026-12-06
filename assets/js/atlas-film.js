// Home film: the atlas points read as table, plate carrée, orthographic globe and Chile.
(async function(){
  const canvas=document.getElementById('map'), ctx=canvas.getContext('2d');
  const film=document.querySelector('.film'), stage=document.querySelector('.stage');
  const sections=[...document.querySelectorAll('.text [data-s]')], btns=[...document.querySelectorAll('[data-go]')];
  const rule=document.getElementById('rule'), lgProj=document.getElementById('lg-proj'), lgCen=document.getElementById('lg-cen'), lgCur=document.getElementById('lg-cur');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('no-motion');
  let atlas; try{ atlas=await (await fetch(document.body.dataset.atlas)).json(); }catch(e){ canvas.remove(); return; }

  const RAD=Math.PI/180, C={void:'#0e1012',steel:'#333943',border:'#444d5a',muted:'#8b96aa',silver:'#bbc2ce',white:'#ffffff',blue:'#007afc'};
  // ---- data: [lonRad, sinLat, cosLat, u, v] per vertex ----
  const pack=(lon,lat)=>[lon*RAD,Math.sin(lat*RAD),Math.cos(lat*RAD),lon/180,lat/90];
  const dots=atlas.dots.map(d=>pack(d[0],d[1]));
  const rings=atlas.rings.map(r=>r.map(p=>pack(p[0],p[1])));
  const chile=atlas.chile.map(r=>r.map(p=>pack(p[0],p[1])));
  let chileHi=null,neighHi=null;
  try{const d=await (await fetch(document.body.dataset.detail)).json();chileHi=d.chile.map(r=>r.map(p=>pack(p[0],p[1])));neighHi=d.neighbors.map(r=>r.map(p=>pack(p[0],p[1])))}catch(e){}
  const N=dots.length, HOME=306; // dot nearest to Santiago: fila 0307 · -71.44, -34.00
  const line=(fix,isLat,from,to,step)=>{const a=[];for(let t=from;t<=to+1e-6;t+=step)a.push(isLat?pack(t,fix):pack(fix,t));return a};
  const grat30=[],grat10=[];
  for(let lon=-180;lon<=180;lon+=10)(lon%30===0?grat30:grat10).push(line(lon,false,-80,80,2.5));
  for(let lat=-80;lat<=80;lat+=10)(lat%30===0?grat30:grat10).push(line(lat,true,-180,180,2.5));
  const cities=[
    {n:'Arica',c:'18°28′ S',p:pack(-70.31,-18.48),len:46},
    {n:'Antofagasta',c:'23°39′ S',p:pack(-70.40,-23.65),len:86},
    {n:'Santiago',c:'33°27′ S',p:pack(-70.66,-33.45),len:46,home:true},
    {n:'Concepción',c:'36°49′ S',p:pack(-73.05,-36.83),len:86},
    {n:'Punta Arenas',c:'53°09′ S',p:pack(-70.91,-53.16),len:104}
  ];
  const places=[{n:'Argentina',p:pack(-65.5,-35)},{n:'Bolivia',p:pack(-64.5,-17.5)},{n:'Perú',p:pack(-73.5,-13.2)},{n:'Océano Pacífico',p:pack(-80.8,-45)}];

  // ---- layout ----
  let W=0,H=0,dpr=1,wide=true,L={};
  const resize=()=>{
    dpr=Math.min(devicePixelRatio||1,2); W=stage.clientWidth; H=stage.clientHeight; wide=W>820;
    canvas.width=Math.round(W*dpr); canvas.height=Math.round(H*dpr);
    const pw=wide?Math.min(W*.58,(H-220)*2):W-40, pcx=wide?W*.67:W/2, pcy=wide?H*.47:64+pw/4+34;
    const cols=Math.ceil(Math.sqrt(N*2)), cell=pw/cols, rows=Math.ceil(N/cols);
    L={pw,pcx,pcy,cols,cell,gx:pcx-pw/2+cell/2,gy:pcy-rows*cell/2+cell/2,
      g1:{l0:-71,p0:-22,R:wide?Math.min(H*.36,W*.23):Math.min(W*.42,H*.22),ox:pcx,oy:wide?H*.49:64+Math.min(W*.42,H*.22)+30,g:0},
      g2:wide?{l0:-71.2,p0:-36.8,R:W*.86/.659,ox:W*.5,oy:H*.36,g:-Math.PI/2}:{l0:-71.2,p0:-36.8,R:H*.44/.659,ox:W*.56,oy:H*.34,g:0}};
  };
  addEventListener('resize',resize); resize();

  // ---- projection: blend b between plate carrée (0) and orthographic o (1) ----
  let b=0,o=L.g1,sl0=0,cl0=1,cg=1,sg=0,X=0,Y=0,HID=false;
  const setOrtho=q=>{o=q;sl0=Math.sin(q.p0*RAD);cl0=Math.cos(q.p0*RAD);cg=Math.cos(q.g);sg=Math.sin(q.g)};
  const proj=v=>{
    const px=L.pcx+v[3]*L.pw/2, py=L.pcy-v[4]*L.pw/4;
    if(b===0){X=px;Y=py;HID=false;return}
    const dl=v[0]-o.l0*RAD, cdl=Math.cos(dl);
    HID=sl0*v[1]+cl0*v[2]*cdl<0;
    const x=v[2]*Math.sin(dl)*o.R, y=-(cl0*v[1]-sl0*v[2]*cdl)*o.R;
    const ox=o.ox+x*cg-y*sg, oy=o.oy+x*sg+y*cg;
    if(b===1){X=ox;Y=oy}else{X=px+(ox-px)*b;Y=py+(oy-py)*b}
  };
  const unproject=(mx,my)=>{ // exact only when a scene is settled
    if(b===0){const lon=(mx-L.pcx)/(L.pw/2)*180,lat=-(my-L.pcy)/(L.pw/4)*90;return Math.abs(lon)>180||Math.abs(lat)>90?null:[lon,lat]}
    const dx=mx-o.ox,dy=my-o.oy,x=(dx*cg+dy*sg)/o.R,y=-(-dx*sg+dy*cg)/o.R,rho=Math.hypot(x,y);
    if(rho>1)return null; if(rho<1e-9)return [o.l0,o.p0];
    const c=Math.asin(rho),sc=Math.sin(c),cc=Math.cos(c);
    return [o.l0+Math.atan2(x*sc,rho*cc*cl0-y*sc*sl0)/RAD, Math.asin(cc*sl0+y*sc*cl0/rho)/RAD];
  };
  const dms=(v,pos,neg)=>{let a=Math.abs(v),d=Math.floor(a),m=Math.round((a-d)*60);if(m===60){d++;m=0}return d+'°'+String(m).padStart(2,'0')+'′ '+(v>=0?pos:neg)};

  // ---- drawing helpers ----
  const path=(verts,close)=>{ // returns nothing; adds to current path, splitting on hidden vertices and big jumps
    let pen=false,lx=0,ly=0;
    for(let i=0;i<verts.length;i++){
      proj(verts[i]);
      if(b===1&&HID){pen=false;continue}
      if(pen&&Math.abs(X-lx)+Math.abs(Y-ly)<o.R*.6+L.pw*.3)ctx.lineTo(X,Y);else ctx.moveTo(X,Y);
      pen=true;lx=X;ly=Y;
    }
  };
  const stroke=(sets,color,alpha,width)=>{ if(alpha<=.01)return; ctx.globalAlpha=alpha;ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();for(const s of sets)path(s);ctx.stroke() };
  const label=(t,x,y,color,alpha,align)=>{ if(alpha<=.01)return; ctx.globalAlpha=alpha;ctx.fillStyle=color;ctx.textAlign=align||'left';ctx.fillText(t,x,y) };

  // ---- scroll state ----
  const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2, sm=(a,c,t)=>Math.min(1,Math.max(0,(t-a)/(c-a))), lerp=(a,c,t)=>a+(c-a)*t;
  const span=()=>film.offsetHeight-stage.offsetHeight;
  const read=()=>Math.min(3,Math.max(0,-film.getBoundingClientRect().top/span()*3.35));
  let target=read(),cur=target,scene=-1,mouse=null,dragLon=0,dragLat=0,drag=null;
  addEventListener('scroll',()=>{target=read()},{passive:true});
  btns.forEach(x=>x.addEventListener('click',()=>scrollTo({top:film.offsetTop+span()*(+x.dataset.go/3.35),behavior:reduce?'auto':'smooth'})));
  canvas.addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect();mouse=[e.clientX-r.left,e.clientY-r.top];
    if(drag){dragLon=drag.lon-(e.clientX-drag.x)/o.R/RAD;dragLat=Math.max(-55,Math.min(55,drag.lat+(e.clientY-drag.y)/o.R/RAD))}});
  canvas.addEventListener('pointerleave',()=>{mouse=null});
  canvas.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&Math.abs(cur-2)<.08){seek=null;drag={x:e.clientX,y:e.clientY,lon:dragLon,lat:dragLat};canvas.setPointerCapture(e.pointerId);canvas.classList.add('dragging')}});
  const end=()=>{drag=null;canvas.classList.remove('dragging')}; canvas.addEventListener('pointerup',end); canvas.addEventListener('pointercancel',end);

  // "Ubicarme en el globo": only on request, used in the browser, never stored or sent
  const loc=document.querySelector('.locate'), locBtn=document.getElementById('locate'), locStatus=document.getElementById('locate-status');
  const geoOK=!!(loc&&'geolocation' in navigator&&isSecureContext);
  let me=null, seek=null;
  if(geoOK)locBtn.addEventListener('click',()=>{
    locBtn.disabled=true; locBtn.setAttribute('aria-busy','true'); locStatus.textContent='Solicitando tu ubicación…';
    const done=m=>{locStatus.textContent=m;locBtn.disabled=false;locBtn.removeAttribute('aria-busy')};
    navigator.geolocation.getCurrentPosition(({coords})=>{
      me=pack(coords.longitude,coords.latitude);
      seek={lon:((coords.longitude-L.g1.l0+540)%360)-180,lat:Math.max(-80,Math.min(80,coords.latitude))-L.g1.p0};
      if(reduce){dragLon=seek.lon;dragLat=seek.lat;seek=null}
      locBtn.textContent='Actualizar mi ubicación'; canvas.dataset.located='true'; done('Ubicación marcada · no se guarda');
    },err=>done(err.code===err.PERMISSION_DENIED?'Permiso no concedido · puedes seguir explorando':'No pudimos obtener tu ubicación · inténtalo otra vez'),
    {enableHighAccuracy:false,timeout:10000,maximumAge:300000});
  });
  const PROJ=['Ninguna · tabla','Plate carrée','Ortográfica','Ortográfica · norte a la izquierda'];
  const setScene=s=>{ if(s===scene)return; scene=s;
    sections.forEach(e=>e.classList.toggle('on',+e.dataset.s===s));
    btns.forEach((x,i)=>{x.toggleAttribute('aria-current',i===s);if(i===s)x.setAttribute('aria-current','step');x.parentElement.classList.toggle('cur',i===s)});
    lgProj.textContent=wide||s<3?PROJ[s]:'Ortográfica';
    canvas.classList.toggle('drag',s===2);if(loc)loc.hidden=!(geoOK&&s===2);document.getElementById('lg-src').textContent='Natural Earth 1:'+(s===3&&chileHi?'10m':'110m');document.getElementById('lg-hint').hidden=document.getElementById('lg-hint-k').hidden=s!==2;
  };

  const t0=performance.now(); let last=t0, i0=0;
  const frame=now=>{
    const dt=Math.min(.25,(now-last)/1000); last=now;
    cur=reduce?target:(Math.abs(target-cur)<.0005?target:lerp(cur,target,1-Math.exp(-dt*5.5)));
    const seg=Math.min(2,Math.floor(cur)), f=ease(Math.min(1,cur-seg)), time=reduce?0:(now-t0)/1000;
    const w=k=>Math.max(0,1-Math.abs(cur-k));
    if(!i0)i0=now; const intro=reduce||target>.04?1:Math.min(1,(now-i0)/1600), shown=Math.round(intro*N);
    setScene(Math.round(cur)); rule.style.transform='scaleX('+(cur/3)+')';
    if(w(2)<.5&&!drag){dragLon*=.9;dragLat*=.9;seek=null}
    if(seek&&!drag){dragLon=lerp(dragLon,seek.lon,1-Math.exp(-dt*3));dragLat=lerp(dragLat,seek.lat,1-Math.exp(-dt*3));if(Math.abs(dragLon-seek.lon)+Math.abs(dragLat-seek.lat)<.05)seek=null}
    const idle=Math.sin(time*.12)*7*w(2);
    const G1={l0:L.g1.l0+idle+dragLon,p0:L.g1.p0+dragLat,R:L.g1.R,ox:L.g1.ox,oy:L.g1.oy,g:0};
    if(seg===0){b=0;setOrtho(G1)}
    else if(seg===1){b=f;setOrtho(G1)}
    else{b=1;const q={};for(const k in G1)q[k]=lerp(G1[k],L.g2[k],f);q.R=G1.R*Math.pow(L.g2.R/G1.R,f);setOrtho(q)}
    const mapA=seg===0?sm(.55,1,f):1, zoom=seg===2?f:0, back=1-b;

    ctx.setTransform(dpr,0,0,dpr,0,0); ctx.globalAlpha=1; ctx.fillStyle=C.void; ctx.fillRect(0,0,W,H);
    ctx.lineJoin='round'; ctx.font='11px "JetBrains Mono",monospace'; ctx.textBaseline='middle';
    try{ctx.letterSpacing='0.7px'}catch(e){}

    // globe disc edge
    if(b>0&&zoom<1){ctx.globalAlpha=b*(1-zoom)*.9;ctx.strokeStyle=C.border;ctx.lineWidth=1;ctx.beginPath();ctx.arc(lerp(L.pcx,o.ox,b),lerp(L.pcy,o.oy,b),o.R*b+L.pw*.5*(1-b)*0,0,7);if(b>.6)ctx.stroke()}
    // graticule
    stroke(grat30,C.steel,mapA*.9,1); stroke(grat10,C.steel,zoom*.75,1);
    // coastlines / borders
    const hi=chileHi?sm(.3,.62,zoom):0;
    stroke(rings,C.muted,mapA*lerp(.55,.8,zoom)*(1-hi),1);
    if(hi>0)stroke(neighHi,C.muted,.8*hi,1);
    // Chile
    const drawChile=(set,al,lw)=>{ if(al<=.01)return;
      ctx.beginPath(); for(const r of set){let first=true;for(const v of r){proj(v);if(b===1&&HID)continue;first?ctx.moveTo(X,Y):ctx.lineTo(X,Y);first=false}ctx.closePath()}
      ctx.globalAlpha=al*lerp(.55,.16,zoom);ctx.fillStyle=C.blue;ctx.fill();
      ctx.globalAlpha=al;ctx.strokeStyle=C.blue;ctx.lineWidth=lw;ctx.stroke();
    };
    drawChile(chile,mapA*(1-hi),1); if(hi>0)drawChile(chileHi,hi,.8);
    // dots: grid -> map, sweeping west to east
    const dotA=lerp(.9,.34,zoom), sz=2;
    ctx.fillStyle=C.silver;
    let hx=0,hy=0;
    for(let i=0;i<N;i++){
      if(i>=shown)break;
      const v=dots[i]; proj(v);
      let x=X,y=Y,a=dotA;
      if(seg===0){const t=ease(sm(0,1,(f-(v[3]*.5+.5)*.42)/.58));const gx=L.gx+(i%L.cols)*L.cell,gy=L.gy+Math.floor(i/L.cols)*L.cell;x=gx+(X-gx)*t;y=gy+(Y-gy)*t}
      else if(HID){if(b===1)continue;a*=back}
      if(i===HOME){hx=x;hy=y;continue}
      ctx.globalAlpha=a; ctx.fillRect(x-sz/2,y-sz/2,sz,sz);
    }
    // the visitor's own position, when they asked for it
    if(me&&b>0){proj(me);if(!(b===1&&HID)){const ma=b*(HID?back:1);ctx.globalAlpha=ma;ctx.fillStyle=C.white;ctx.fillRect(X-2.5,Y-2.5,5,5);ctx.strokeStyle=C.white;ctx.lineWidth=1;ctx.strokeRect(X-6.5,Y-6.5,13,13);if(wide)label('Tú',X+16,Y,C.white,ma)}}
    // the one row we follow: fila 0307, the dot nearest to Santiago
    const homeA=1-zoom;
    if(homeA>.01){
      if(shown<=HOME){hx=-99;hy=-99}
      ctx.globalAlpha=homeA;ctx.fillStyle=C.blue;ctx.fillRect(hx-2.5,hy-2.5,5,5);
      ctx.strokeStyle=C.blue;ctx.lineWidth=1;ctx.globalAlpha=homeA*.9;ctx.strokeRect(hx-6.5,hy-6.5,13,13);
      const t0a=w(0)*(1-sm(0,.35,cur))*sm(.8,1,intro), t1a=sm(.75,1,cur)*(1-zoom);
      if(wide){
        label('Fila 0307',hx+16,hy-7,C.white,t0a); label('lon −71,44  lat −34,00',hx+16,hy+8,C.muted,t0a);
        label('Santiago',hx-16,hy,C.white,t1a,'right');
      }
    }
    // table header (scene 0)
    const hA=(1-sm(0,.25,cur));
    if(hA>.01){
      const x0=L.gx-L.cell/2, y0=L.gy-L.cell/2-18;
      label('N°      LON       LAT',x0,y0,C.muted,hA);
      label(shown.toLocaleString('es-CL')+' filas',x0+L.pw,y0,intro<1?C.white:C.muted,hA,'right');
    }
    // plate labels (scene 1)
    const pA=w(1)*(1-b);
    if(pA>.01&&wide){ for(const lat of [60,30,0,-30,-60]){const y=L.pcy-lat/90*L.pw/4;label(lat===0?'0°':Math.abs(lat)+'° '+(lat>0?'N':'S'),L.pcx-L.pw/2-14,y,C.muted,pA,'right')} }
    // territory (scene 3)
    if(zoom>.01){
      const zA=sm(.55,1,zoom);
      for(const P of places){proj(P.p);if(HID)continue;const sp=P.n.toUpperCase();ctx.save();try{ctx.letterSpacing='4px'}catch(e){};label(sp,X,Y,C.muted,zA*.6,'center');ctx.restore()}
      if(wide)for(const lat of [-20,-30,-40,-50]){proj(pack(-77.2,lat));if(!HID)label(Math.abs(lat)+'° S',X,Y,C.muted,zA*.9,'center')}
      for(const ci of cities){
        proj(ci.p); if(HID)continue;
        const dirx=wide?0:-1, diry=wide?1:0, len=wide?ci.len:(ci.len>60?64:34), ex=X+dirx*len, ey=Y+diry*len;
        ctx.globalAlpha=zA*(ci.home?1:.7);ctx.strokeStyle=ci.home?C.blue:C.muted;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(X+dirx*6,Y+diry*6);ctx.lineTo(ex,ey);ctx.stroke();
        ctx.fillStyle=ci.home?C.blue:C.silver;ctx.globalAlpha=zA;ctx.fillRect(X-2.5,Y-2.5,5,5);
        if(ci.home){ctx.globalAlpha=zA*(.55+.35*Math.sin(time*2));ctx.strokeRect(X-6.5,Y-6.5,13,13)}
        if(wide){label(ci.n,ex,ey+14,ci.home?C.white:C.silver,zA,'center');label(ci.c,ex,ey+29,C.muted,zA,'center')}
        else{label(ci.n,ex-8,ey,ci.home?C.white:C.silver,zA,'right')}
      }
    }
    // legend
    const settled=Math.abs(cur-Math.round(cur))<.03, s=Math.round(cur);
    lgCen.textContent=s===0?'—':s===1?'0°00′ N · 0°00′ E':dms(o.p0,'N','S')+' · '+dms(((o.l0+540)%360)-180,'E','O');
    let ct='—'; if(mouse&&settled&&s>0){const ll=unproject(mouse[0],mouse[1]);if(ll)ct=dms(ll[1],'N','S')+' · '+dms(((ll[0]+540)%360)-180,'E','O')}
    if(lgCur.textContent!==ct)lgCur.textContent=ct;
    requestAnimationFrame(frame);
  };
  if(document.fonts&&document.fonts.ready)await Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,800))]);
  requestAnimationFrame(frame);
})();

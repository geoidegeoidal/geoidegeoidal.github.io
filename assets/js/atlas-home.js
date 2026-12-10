// Home page canvases: South America woven cell by cell (south up) and the strip of Chile beside the quote.
(function(){
  const root=document.documentElement, hero=document.querySelector('.hero'), weave=document.getElementById('weave');
  if(!hero||!weave)return;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches||root.classList.contains('no-motion');
  const P={void:'#150f1d',paper:'#f3e9d6',muted:'#b0a596',thread:'#3a2f4a',lime:'#d6de59',achiote:'#ee6a35',anil:'#3446d6',magenta:'#d9567f',selva:'#23957a',ocre:'#eba43c',violeta:'#7659c2'};
  const RAD=Math.PI/180, LAT=-33.45, LON=-70.66, FILL=[P.magenta,P.selva,P.ocre,P.anil,P.violeta];
  const DPR=()=>Math.min(devicePixelRatio||1,2);
  const dm=v=>{let a=Math.abs(v),d=Math.floor(a),m=Math.round((a-d)*60);if(m===60){d++;m=0}return d+'°'+String(m).padStart(2,'0')+'′'};
  const hash=(a,b)=>{let h=Math.imul(a^0x9e3779b9,0x85ebca6b)^Math.imul(b+0x7f4a7c15,0xc2b2ae35);h^=h>>>15;h=Math.imul(h,0x2c1b3c6d);return (h^(h>>>13))>>>0};
  const trace=(g,ring,T)=>{g.beginPath();ring.forEach(([x,y],i)=>{const[p,q]=T(x,y);i?g.lineTo(p,q):g.moveTo(p,q)});g.closePath()};
  const inSouthAmerica=r=>{let n=0;for(const[x,y]of r)if(x>-92&&x<-30&&y>-57&&y<14)n++;return n>r.length*.6};

  fetch(document.body.dataset.atlas).then(r=>r.json()).then(atlas=>{
    const land=atlas.rings.filter(inSouthAmerica);
    heroMap(land,atlas.chile);
    // the strip beside the quote uses the 1:10m outline; it loads when the quote is near and falls back to 1:110m
    const strip=document.getElementById('chile'), detail=document.body.dataset.detail;
    if(strip){const io=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;io.disconnect();
      (detail?fetch(detail).then(r=>r.json()).then(d=>d.chile):Promise.reject()).catch(()=>atlas.chile).then(rings=>chileStrip(strip,rings))},{rootMargin:'800px'});io.observe(strip)}
  }).catch(()=>{});

  // ---------- hero: every cell is a pixel and a stitch ----------
  function heroMap(land,chile){
    const g=weave.getContext('2d'), cur=document.getElementById('hero-cur'), res=document.getElementById('hero-res');
    const K=Math.cos(20*RAD);
    let T,TI,W=0,H=0,cell=10,cells=[],base=null,mouse=null,dirty=true,t0=null,visible=true;
    const fit=()=>{const wide=W>820,bx=[-82,-34],by=[-56,13],sW=(bx[1]-bx[0])*K,sH=by[1]-by[0];
      const s=Math.min((wide?W*.44:W*.84)/sW,(wide?H*.78:H*.9)/sH),cx=wide?W*.7:W*.5,cy=wide?H*.54:H*.5,mx=(bx[0]+bx[1])/2,my=(by[0]+by[1])/2;
      T=(lon,lat)=>[cx-((lon-mx)*K)*s,cy+(lat-my)*s]; TI=(x,y)=>[mx-(x-cx)/s/K,my+(y-cy)/s]; return s};
    const build=()=>{const dpr=DPR();W=weave.clientWidth;H=weave.clientHeight;if(!W||!H)return;weave.width=W*dpr;weave.height=H*dpr;cell=W>820?10:7;const s=fit();
      if(res)res.textContent=Math.round(cell/s*111)+' km';
      // one colour index per country, read back at the centre of each cell
      const id=document.createElement('canvas');id.width=W;id.height=H;const ig=id.getContext('2d',{willReadFrequently:true});
      land.forEach((r,i)=>{trace(ig,r,T);ig.fillStyle='rgb('+(i%200+1)+',0,0)';ig.fill()});
      for(const r of chile){trace(ig,r,T);ig.fillStyle=ig.strokeStyle='rgb(255,0,0)';ig.fill();ig.lineWidth=cell*.55;ig.stroke()}
      const d=ig.getImageData(0,0,W,H).data;cells=[];
      base=document.createElement('canvas');base.width=W*dpr;base.height=H*dpr;const b=base.getContext('2d');b.setTransform(dpr,0,0,dpr,0,0);
      const[sx,sy]=T(LON,LAT),ox=((sx-cell/2)%cell+cell)%cell-cell,oy=((sy-cell/2)%cell+cell)%cell-cell; // Santiago sits in the centre of a cell
      for(let y=oy;y<H;y+=cell)for(let x=ox;x<W;x+=cell){const px=Math.round(x+cell/2),py=Math.round(y+cell/2);if(px<0||py<0||px>=W||py>=H)continue;const k=(py*W+px)*4,v=d[k+3]>120?d[k]:0;
        if(v){const c=v===255?P.achiote:FILL[(v-1)%FILL.length];cells.push([x,y,c]);b.fillStyle=c;b.fillRect(x+.5,y+.5,cell-1,cell-1)}}
      // warp threads: a darker stripe every other column gives the cloth its grain
      b.globalAlpha=.16;b.fillStyle=P.void;for(const[x,y]of cells)if(Math.round((x-ox)/cell)%2)b.fillRect(x+.5,y+.5,cell-1,cell-1);b.globalAlpha=1;
      b.lineJoin='round';b.strokeStyle=P.void;b.lineWidth=2;for(const r of land){trace(b,r,T);b.stroke()}
      b.fillStyle=P.lime;b.fillRect(sx-cell/2+.5,sy-cell/2+.5,cell-1,cell-1);b.strokeStyle=P.lime;b.lineWidth=1.5;b.strokeRect(sx-cell*1.5,sy-cell*1.5,cell*3,cell*3);
      b.font='600 11px "JetBrains Mono",monospace';b.textBaseline='middle';b.textAlign='right';b.lineWidth=4;b.strokeStyle=P.void;b.strokeText('SANTIAGO',sx-cell*2.2,sy);b.fillStyle=P.paper;b.fillText('SANTIAGO',sx-cell*2.2,sy);
      b.font='11px "JetBrains Mono",monospace';b.fillStyle=P.muted;for(const lat of [-50,-30,-10,10]){const[p,q]=T(-83,lat);b.fillText(Math.abs(lat)+'°'+(lat<0?' S':' N'),Math.min(p+46,W-8),q)}
      const[ax,ay]=T(-58,-57);b.fillStyle=P.lime;for(const[a,c]of[[0,-4],[-1,-3],[0,-3],[1,-3],[-2,-2],[0,-2],[2,-2],[0,-1],[0,0]])b.fillRect(ax+a*6-3,ay+c*6-16,5,5);
      b.textAlign='center';b.fillText('SUR',ax,ay+2);dirty=true};
    const draw=t=>{if(!base)return;const dpr=DPR();g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,weave.width,weave.height);
      if(t0==null)t0=t;const pr=reduce?1:Math.min(1,(t-t0)/1700),ease=1-Math.pow(1-pr,3),rows=Math.ceil(weave.height*ease);
      if(rows>0)g.drawImage(base,0,0,weave.width,rows,0,0,weave.width,rows);g.setTransform(dpr,0,0,dpr,0,0);
      if(pr<1){ // the cloth comes off the loom row by row
        g.fillStyle=P.paper;g.globalAlpha=.8;const ry=H*ease;for(const c of cells)if(Math.abs(c[1]-ry)<cell)g.fillRect(c[0]+.5,c[1]+.5,cell-1,cell-1);g.globalAlpha=1;return}
      if(!reduce&&cells.length){const step=Math.floor(t/220);g.fillStyle=P.paper;
        for(let k=0;k<46;k++){const c=cells[hash(k,step)%cells.length];g.globalAlpha=.25+(hash(k,step+9)%60)/100;g.fillRect(c[0]+.5,c[1]+.5,cell-1,cell-1)}
        const row=H-((t/26)%(H+cell*8));g.globalAlpha=.5;for(const c of cells)if(Math.abs(c[1]-row)<cell*.6)g.fillRect(c[0]+.5,c[1]+.5,cell-1,cell-1);g.globalAlpha=1} // the shuttle
      if(mouse){const R=cell*5.5;for(const c of cells){const dd=Math.hypot(c[0]+cell/2-mouse[0],c[1]+cell/2-mouse[1]);if(dd>R)continue;const k=1-dd/R,gr=k*3;
          g.fillStyle=c[2];g.fillRect(c[0]-gr,c[1]-gr,cell+gr*2,cell+gr*2);g.globalAlpha=k*.35;g.fillStyle=P.paper;g.fillRect(c[0]-gr,c[1]-gr,cell+gr*2,cell+gr*2);g.globalAlpha=1}
        g.strokeStyle=P.lime;g.lineWidth=1;g.beginPath();g.moveTo(mouse[0]-R-10,mouse[1]+.5);g.lineTo(mouse[0]+R+10,mouse[1]+.5);g.moveTo(mouse[0]+.5,mouse[1]-R-10);g.lineTo(mouse[0]+.5,mouse[1]+R+10);g.stroke()}};
    hero.addEventListener('pointermove',e=>{if(!TI)return;const r=weave.getBoundingClientRect();mouse=[e.clientX-r.left,e.clientY-r.top];dirty=true;const[lon,lat]=TI(mouse[0],mouse[1]);
      if(cur)cur.textContent=Math.abs(lat)>90||Math.abs(lon)>180?'—':dm(lat)+' '+(lat>=0?'N':'S')+' · '+dm(lon)+' '+(lon>=0?'E':'O')});
    hero.addEventListener('pointerleave',()=>{mouse=null;dirty=true;if(cur)cur.textContent='—'});
    new IntersectionObserver(es=>{visible=es[0].isIntersecting}).observe(hero);
    // the loop rests while the hero is off screen or the tab is hidden
    const loop=t=>{if(visible&&!document.hidden&&(!reduce||dirty||t0==null)){draw(t);dirty=false}requestAnimationFrame(loop)};
    addEventListener('resize',build);build();if(document.fonts)document.fonts.ready.then(build);requestAnimationFrame(loop);
  }

  // ---------- Chile, told cell by cell as the page scrolls ----------
  function chileStrip(c,chile){
    const g=c.getContext('2d');let cs=[],cw=0,ch=0,sz=6,home=null;
    const make=()=>{const dpr=DPR();cw=c.clientWidth;ch=c.clientHeight;if(!cw||!ch)return;c.width=cw*dpr;c.height=ch*dpr;g.setTransform(dpr,0,0,dpr,0,0);sz=cw>100?6:5;
      const k=Math.cos(37*RAD),x0=-76,x1=-66,y0=-56,y1=-17,sc=Math.min(cw/((x1-x0)*k),ch/(y1-y0)),ox=(cw-(x1-x0)*k*sc)/2,oy=(ch-(y1-y0)*sc)/2;
      const T=(lon,lat)=>[ox+(x1-lon)*k*sc,oy+(lat-y0)*sc]; // south up, like the hero
      const m=document.createElement('canvas');m.width=cw;m.height=ch;const mg=m.getContext('2d',{willReadFrequently:true});mg.fillStyle=mg.strokeStyle='#000';mg.lineWidth=sz*.9;
      for(const r of chile){trace(mg,r,T);mg.fill();mg.stroke()}
      const d=mg.getImageData(0,0,cw,ch).data;cs=[];
      for(let y=0;y<ch;y+=sz)for(let x=0;x<cw;x+=sz){const px=Math.min(cw-1,x+(sz>>1)),py=Math.min(ch-1,y+(sz>>1));if(d[(py*cw+px)*4+3]>110)cs.push([x,y])}
      const[sx,sy]=T(LON,LAT);home=[Math.floor(sx/sz)*sz,Math.floor(sy/sz)*sz];paint()};
    const paint=()=>{if(!cs.length)return;const r=c.getBoundingClientRect(),pr=reduce?1:Math.max(0,Math.min(1,(innerHeight*.8-r.top)/(r.height*.9))),lim=pr*ch;
      g.clearRect(0,0,cw,ch);for(const[x,y]of cs){const d=lim-y;g.fillStyle=d>sz*2?P.achiote:d>0?P.paper:P.thread;g.fillRect(x+.5,y+.5,sz-1,sz-1)}
      if(home&&lim>home[1]){g.fillStyle=P.lime;g.fillRect(home[0]+.5,home[1]+.5,sz-1,sz-1);g.strokeStyle=P.lime;g.lineWidth=1.5;g.strokeRect(home[0]-sz,home[1]-sz,sz*3,sz*3)}};
    addEventListener('scroll',paint,{passive:true});addEventListener('resize',make);make();
  }
})();

// Home: 12,522 dots go from a portrait to loose data, bars, a map, a decision and a figure while the reader scrolls.
import { Dots, rgb, ramp, text } from './dots.js';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t;
const cv = $('#cv'), ov = $('#ov'), root = document.documentElement;
// Without WebGL or data, each stage shows the still image kept in its noscript
const still = () => { root.classList.add('still'); $$('.st noscript').forEach(n => { n.outerHTML = n.textContent; }); };
const unpack = (s, T) => new T(Uint8Array.from(atob(s), c => c.charCodeAt(0)).buffer);

// without GSAP the page keeps working, only still
const flat = RM || !window.gsap || !window.ScrollTrigger; root.classList.toggle('flat', flat);
tools(); chapters();
if (!flat) motion();
const load = fetch(cv.dataset.src).then(r => { if (!r.ok) throw new Error('territorio.json ' + r.status); return r.json(); });
load.then(async d => {
  bootcamp(d);
  await stages({ ...d, face: unpack(d.face, Uint16Array), tone: unpack(d.tone, Uint8Array), map: unpack(d.map, Uint16Array), com: unpack(d.com, Uint8Array) });
}).catch(e => { console.warn(e.message); still(); });

/* --- the dots --- */
async function stages(D) {
  const N = D.n, V = ['#33104f', '#3b5a9b', '#1c8f88', '#4fbf63', '#f2cf1a'].map(rgb), ink = rgb('#2a1250'), pale = rgb('#7a63a8'), hot = rgb('#ffe11f');
  const E = Dots(cv, N); cv.addEventListener('webglcontextlost', still);
  const stage = f => { const p = new Float32Array(N * 3), c = new Float32Array(N * 3); for (let i = 0; i < N; i++) { const [x, y, s, k] = f(i); p.set([x, y, s], i * 3); c.set(k, i * 3); } return { p, c }; };
  const start = []; { let a = 0; D.c.forEach((_, i) => { const m = D.com.filter(v => v === i).length; start.push([a, m]); a += m; }); }
  const upright = matchMedia('(max-width:800px) and (orientation:portrait)'), blocks = $$('.st>div');
  const tall = b => { const r = [...b.children].filter(e => e.offsetHeight).map(e => e.getBoundingClientRect()); return r.at(-1).bottom - r[0].top; };
  let phone;
  // one column of names while the letters stay at 9 px or more, two if not
  function small(W, H) {
    const pen = document.createElement('canvas').getContext('2d'), top = phone ? 16 : 74, high = (phone ? blocks[0].clientHeight - 108 - tall(blocks[2]) : H - 12) - top, x = phone ? 12 : W * .5, all = D.c.length;
    const cols = high / all < 9.8 ? 2 : 1, n = Math.ceil(all / cols), row = high / n, size = Math.min(13, row * .92); pen.font = `600 ${size}px Bricolage`;
    const names = [...Array(cols)].map((_, k) => Math.max(...D.c.slice(k * n, k * n + n).map(c => pen.measureText(c.n).width)) + 8), most = names.map((_, k) => start[k * n][1]), sum = a => a.reduce((s, v) => s + v, 0);
    const u = (W - 12 - x - sum(names) - 14 * (cols - 1)) / sum(most), lines = Math.max(4, Math.round(Math.sqrt(row * .76 / u)));
    return { n, row, top, size, lines, pitch: .76 / lines, pad: .12, sx: u * lines, left: names.map((w, k) => x + w + (k ? names[0] + most[0] * u + 14 : 0)) };
  }
  function build() {
    E.size();
    const W = cv.clientWidth, H = innerHeight; phone = upright.matches;
    const fs = phone ? Math.max(200, Math.min(W * .96, blocks[0].clientHeight - 154 - Math.max(...blocks.map(tall)))) : Math.min(W * .56, H * .98, H - 64), fx = phone ? (W - fs) / 2 : W - fs - W * .015, fy = phone ? 46 : H - fs, sz = fs / 1000, hy = phone ? fy : (H - fs) / 2;
    const face = stage(i => { const t = D.tone[i] / 255; return [fx + D.face[i * 2] / 65535 * fs, fy + D.face[i * 2 + 1] / 65535 * fs + (phone ? 0 : 4), D.step * fs * mix(1.28, .5, Math.pow(t, 1.1)), ramp(V, Math.pow(t, .82) * 1.02)]; });
    const loose = stage(i => { const r = k => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); }; return [(phone ? 0 : W * .45) + r(1) * (phone ? W : W * .55), r(2) * (phone ? fy + fs : H), (1.6 + r(3) * 2.6) * (phone ? .8 : 1), ink]; });
    // bars: one row per commune, every one with its name; on a small screen they use all the room the text leaves
    const rows = D.c.length, wide = { n: rows, row: fs * .94 / rows, top: hy + fs * .03, size: 12, lines: 4, pitch: .19, pad: .2, left: [fx + fs * .2] }; wide.sx = fs * .78 / Math.ceil(start[0][1] / 4);
    const B = wide.row < 12 ? small(W, H) : wide, seat = q => [B.left[q / B.n | 0], B.top + q % B.n * B.row];
    const bars = stage(i => { const q = D.com[i], j = i - start[q][0], [x, y] = seat(q); return [x + (j / B.lines | 0) * B.sx, y + (j % B.lines) * B.row * B.pitch + B.row * B.pad, Math.min(B.sx * .98, B.row * B.pitch * 1.05), ramp(V, q / 54)]; });
    const ms = fs * .96, mx = fx + fs * .03, my = hy + fs * .02, pos = i => [mx + D.map[i * 2] / 65535 * ms, my + D.map[i * 2 + 1] / 65535 * ms];
    const map = stage(i => [...pos(i), 4.3 * sz, V[2]]);
    // communes with fewer than 4.2 street markets per 100,000 people
    const few = D.c.map(c => c.f / c.p * 1e5 < 4.2), decision = stage(i => { const h = few[D.com[i]]; return [...pos(i), (h ? 6 : 3) * sz, h ? hot : pale]; });
    const inside = text('50%', '800 $px Bricolage', fs | 0, (fs * .6) | 0), pts = [], step = Math.sqrt(fs * fs * .6 * .42 / N);
    for (let y = 0; y < fs * .6; y += step) for (let x = 0; x < fs - 1; x += step) if (inside(x, y)) pts.push([x, y]);
    const half = stage(i => { const p = pts[Math.floor(i * pts.length / N)] || [0, 0]; return [fx + p[0], hy + fs * .2 + p[1], 4.2 * sz * (phone ? 1.4 : 1.15), V[0]]; });
    E.set([face, loose, bars, map, decision, half, face]);

    // labels over the dots
    ov.replaceChildren();
    const label = (cls, on, css, html) => { const e = document.createElement('span'); e.className = cls; e.dataset.o = on; e.style.cssText = css; e.innerHTML = html; ov.append(e); };
    D.c.forEach((c, i) => { const [x, y] = seat(i); label('bar', 2, `left:${x}px;top:${y + B.row * (B === wide ? .42 : .5)}px;font-size:${B.size}px`, c.n); });
    ov.insertAdjacentHTML('beforeend', `<svg data-o="3,4" viewBox="0 0 1 1" style="left:${mx}px;top:${my}px;width:${ms}px;height:${ms}px">${D.c.map(c => `<path d="${c.d}"/>`).join('')}</svg>`);
    for (const name of ['San Bernardo', 'La Granja']) {
      const k = D.c.findIndex(c => c.n === name); let x = 0, y = 0;
      for (let i = start[k][0]; i < start[k][0] + start[k][1]; i++) { const p = pos(i); x += p[0]; y += p[1]; }
      label('mk', 4, `left:${x / start[k][1]}px;top:${y / start[k][1]}px`, `${name}: ${D.c[k].f} ferias<br>${Math.round(D.c[k].p / 1000)} mil personas`);
    }
  }
  await document.fonts.load('800 100px Bricolage'); build();
  let width = innerWidth; addEventListener('resize', () => {
    if (innerWidth === width && phone) return; words.forEach(e => { e.style.opacity = ''; }); build();
    if (innerWidth !== width && place) { const r = place[0].getBoundingClientRect(); scrollTo({ top: r.top + scrollY + place[1] * r.height, behavior: 'instant' }); } // turning the phone keeps the reader in the same part
    width = innerWidth;
  });

  const S = $$('[data-s]'), words = $$('.st:not(.last)>div'), parts = $$('main>section,main>#obra'), first = $('#obra'), last = $('#hola');
  const target = () => { const h = innerHeight; let v = 0; for (let i = 1; i < S.length; i++) { const t = S[i].getBoundingClientRect().top; if (t <= h) v = +S[i].dataset.s - 1 + clamp((h - t) / (h * .95)); } return v; };
  let now = 0, before = 0, place;
  requestAnimationFrame(function frame(clock) {
    const v = target(); now += (v - now) * (RM ? 1 : 1 - Math.exp(-Math.min(250, clock - before) / 110)); before = clock; if (Math.abs(v - now) > 1.2) now = v;
    const n = Math.round(now), settled = Math.abs(now - n) < .12, covered = first.getBoundingClientRect().top < -innerHeight * .1 && last.getBoundingClientRect().top > innerHeight;
    $$('#ov>*').forEach(e => e.classList.toggle('on', settled && e.dataset.o.split(',').includes('' + n)));
    // on a phone the text leaves over the dots, so it fades as it goes up
    if (phone) words.forEach(e => { e.style.opacity = clamp(1 + e.getBoundingClientRect().top / (innerHeight * .14)); });
    if (innerWidth === width) for (const e of parts) { const r = e.getBoundingClientRect(); if (r.bottom > 0) { place = [e, Math.max(0, -r.top / r.height)]; break; } }
    const up = Math.min(0, last.getBoundingClientRect().top); cv.style.transform = ov.style.transform = up ? `translateY(${up}px)` : ''; // the last portrait leaves together with its text
    root.dataset.g = n; cv.style.visibility = covered ? 'hidden' : '';
    if (!covered) { E.go(now); E.draw(RM ? 0 : clock / 1000); }
    requestAnimationFrame(frame);
  });
}

/* --- tools: touch one and see where it was used --- */
function tools() {
  const list = JSON.parse($('#tools-data').textContent), card = $('#tc'), box = $('#to'), buttons = $$('button', box); let at = -1, own = RM, seen = false;
  const pick = i => {
    if (i === at) return; at = i; const t = list[i], show = document.createElement('div'), body = document.createElement('div');
    buttons.forEach((b, k) => b.setAttribute('aria-pressed', k === i));
    show.className = 'v'; const inner = show.appendChild(document.createElement(t.image ? 'img' : 'span'));
    if (t.image) { inner.src = t.image; inner.alt = ''; } else { inner.textContent = t.words; show.style.setProperty('--h', t.ink); }
    body.append(Object.assign(document.createElement('b'), { textContent: t.name }), Object.assign(document.createElement('p'), { textContent: t.text }));
    if (t.url) { const a = body.appendChild(Object.assign(document.createElement('a'), { href: t.url, textContent: 'Verlo' })); a.insertAdjacentHTML('beforeend', '<span class="vh"></span>'); a.lastChild.textContent = ' en ' + t.name; if (/^https:/.test(t.url)) { a.target = '_blank'; a.rel = 'noopener noreferrer'; } }
    card.replaceChildren(show, body);
    if (!t.image) { const size = parseFloat(getComputedStyle(inner).fontSize); inner.style.fontSize = Math.min(size, size * (show.clientWidth - 28) / inner.offsetWidth) + 'px'; }
    if (!RM) gsap.from(inner, { scale: 1.25, opacity: 0, duration: .45, ease: 'power3.out' });
  };
  const choose = b => { if (!b) return; own = true; card.setAttribute('aria-live', 'polite'); pick(buttons.indexOf(b)); };
  box.addEventListener('click', e => choose(e.target.closest('button')));
  box.addEventListener('focusin', e => { if (e.target.matches('button:focus-visible')) choose(e.target); });
  box.addEventListener('pointerover', e => { if (e.pointerType === 'mouse') choose(e.target.closest('button')); });
  card.addEventListener('pointerenter', () => { own = true; }); card.addEventListener('focusin', () => { own = true; });
  document.fonts.ready.then(() => pick(0));
  new IntersectionObserver(e => { seen = e[0].isIntersecting; }, { threshold: .15 }).observe(box);
  setInterval(() => { if (seen && !own && !document.hidden) pick((at + 1) % list.length); }, 2300);
}

/* --- bootcamp: a viewer builds itself while the three sessions pass --- */
function bootcamp(D) {
  const win = $('#wi'), NAMES = ['Puente Alto', 'Maipú', 'San Bernardo', 'Ñuñoa'], address = ['Tu idea', 'localhost', 'tunombre.github.io/ferias']; let own = false, k = 0, at = -1, typing;
  $('#ms').innerHTML = D.c.map(c => `<path d="${c.d}" data-n="${c.n}"/>`).join('') + ['bf', 'pt'].map(g => `<g class="${g}">${D.fer.map(([x, y]) => `<circle cx="${x}" cy="${y}"/>`).join('')}</g>`).join('');
  $('#ch').innerHTML = NAMES.map(c => `<button type="button" aria-pressed="false">${c}</button>`).join('');
  const commune = n => { $$('#ms path').forEach(p => p.classList.toggle('on', p.dataset.n === n)); $$('#ch button').forEach(b => b.setAttribute('aria-pressed', b.textContent === n)); $('#cn').textContent = D.c.find(c => c.n === n).f; };
  commune(NAMES[0]); $('#ch').onclick = e => { const b = e.target.closest('button'); if (b) { own = true; commune(b.textContent); } }; $('#ch').addEventListener('focusin', () => { own = true; });
  setInterval(() => { if (win.dataset.p === '1' && !own && !RM && !document.hidden) commune(NAMES[++k % NAMES.length]); }, 1500);
  const step = () => {
    const h = innerHeight; win.classList.toggle('in', win.getBoundingClientRect().top < h * .7);
    let p = 0; $$('#bs>div').forEach((d, i) => { if (d.getBoundingClientRect().top < h * (innerWidth < 801 ? .72 : .5)) p = i; });
    if (p === at) return; at = p; win.dataset.p = p;
    const bar = $('#ur'); clearInterval(typing); bar.classList.remove('ok'); let n = RM ? 99 : 0;
    const type = () => { bar.textContent = address[p].slice(0, ++n); if (n >= address[p].length) { clearInterval(typing); bar.classList.toggle('ok', p === 2); } };
    if (!RM) typing = setInterval(type, 42); type();
  };
  addEventListener('scroll', step, { passive: true }); step();
}

/* --- keyboard: a focused link is never left under a sticky card or outside the strip of maps --- */
function chapters() {
  const works = $('#obra'), strip = $('#mapas'), rail = $('#mapas ol');
  const over = c => Math.max(0, c.offsetHeight - innerHeight), stick = () => $$('.card', works).forEach(c => c.style.setProperty('--t', -over(c) + 'px'));
  stick(); new ResizeObserver(stick).observe(works); addEventListener('resize', stick);
  works.addEventListener('focusin', e => {
    if (!e.target.matches(':focus-visible')) return; let y = works.offsetTop;
    for (const c of $$('.card', works)) { if (c.contains(e.target)) { y += over(c); break; } y += c.offsetHeight + parseFloat(getComputedStyle(c).marginBottom); }
    scrollTo({ top: y, behavior: 'instant' });
  });
  if (flat) return;
  rail.addEventListener('focusin', e => {
    const li = e.target.closest('li'), room = rail.scrollWidth - innerWidth; rail.parentElement.scrollLeft = 0; rail.scrollLeft = 0;
    if (e.target.matches(':focus-visible')) scrollTo({ top: strip.offsetTop + clamp((li.offsetLeft - (innerWidth - li.offsetWidth) / 2) / room) * (strip.offsetHeight - innerHeight), behavior: 'instant' });
  });
}

function motion() {
  gsap.registerPlugin(ScrollTrigger);
  const enter = (what, from, trigger = what, start = 'top 88%') => gsap.from(what, { duration: .9, ease: 'power3.out', ...from, scrollTrigger: { trigger, start } });
  $$('.card').forEach(c => { const img = $('img', c); if (img) gsap.from(img, { scale: 1.22, yPercent: 7, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'top top', scrub: true } }); });
  $$('.job u').forEach(u => enter(u, { scaleX: 0, duration: 1.1 }, u.parentElement));
  enter('#dt i', { scale: 0, duration: .5, ease: 'back.out(2)', stagger: .025 }, '#dt', 'top 85%');
  enter('#pp i', { scale: 0, y: -60, duration: .55, ease: 'back.out(1.6)', stagger: { each: .009, from: 'random' } }, '#pp');
  $$('.s>h2,.ln,.rp a,.bz').forEach(e => enter(e, { y: 60, opacity: 0 }, e, 'top 90%'));
  enter('.bk a', { y: 160, rotate: 9, opacity: 0, stagger: .12, duration: 1 }, '.bk', 'top 85%');
  const rail = $('#mapas ol'); gsap.to(rail, { x: () => -(rail.scrollWidth - innerWidth), ease: 'none', scrollTrigger: { trigger: '#mapas', start: 'top top', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true } });
}

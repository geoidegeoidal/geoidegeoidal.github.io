// Inner pages: maps, code, blog, posts, privacy and 404.
const fs = require('node:fs'), path = require('node:path');
const { assert, base, launch, watch, noOverflow, scrollThrough, axe, ink } = require('./helpers.cjs');
const projects = JSON.parse(fs.readFileSync(path.join(__dirname, '../_data/projects.json'), 'utf8'));
const posts = fs.readdirSync(path.join(__dirname, '../_posts')).filter(f => f.endsWith('.md'));
const FERIA = '/conmapas/gis/2026/09/22/la-feria-queda-a-quince-minutos.html', TUTORIAL = '/python/gis/2025/01/02/mi-primer-analisis.html';
const LUZ = '/bitacora/luz-rm-cortes-energia-territorio/';
const routes = ['/maps.html', '/code.html', '/blog.html', '/privacidad.html', '/404.html', FERIA, TUTORIAL, LUZ];

(async () => {
  const browser = await launch();
  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage(), problems = watch(page);

    // --- every page: structure, navigation, images, links, world map, accessibility ---
    for (const route of routes) {
      const res = await page.goto(base + route, { waitUntil: 'networkidle' });
      if (route !== '/404.html') assert.equal(res.status(), 200, route);
      assert.equal(await page.locator('h1').count(), 1, route + ' h1');
      assert.equal(await page.locator('html').getAttribute('lang'), 'es');
      assert(await page.locator('.nav2').evaluate(n => { const r = n.getBoundingClientRect(); return r.top === 0 && r.height > 40; }), route + ' nav visible');
      assert.equal(await page.locator('.skip').getAttribute('href'), '#contenido');
      await scrollThrough(page);
      assert.equal(await page.locator('[data-r]:not(.in)').count(), 0, route + ' reveals fired');
      assert(await page.locator('main img').evaluateAll(a => a.every(i => i.complete && i.naturalWidth > 0)), route + ' images loaded');
      assert(await page.locator('a[target="_blank"]').evaluateAll(a => a.every(l => /noopener/.test(l.rel))), route + ' external links');
      await page.waitForTimeout(2300);
      assert(await ink(page, '[data-world] canvas') > 1200, route + ' world map');
      assert.equal(await page.locator('.foot a[href$="/privacidad.html"]').count(), 1, route + ' privacy link');
      assert.equal(await page.locator('.nav2 .ju .logo').evaluate(s => getComputedStyle(s).color), 'rgb(214, 222, 89)', route + ' logo in lime');
      // pages carry the lime section mark; articles the lime reading bar; the policy its lime section numbers
      assert.equal(await page.evaluate(() => { const i = document.querySelector('.idx'), r = document.querySelector('.readbar'); const n = document.querySelector('.priv h2 .mono'); return i ? getComputedStyle(i, '::before').borderTopColor : r ? getComputedStyle(r).backgroundColor : getComputedStyle(n).color; }), 'rgb(214, 222, 89)', route + ' lime mark');
      await axe(page, route + ' 1440');
    }
    const current = async (route, label) => { await page.goto(base + route); assert.equal(await page.locator('.nav2 a[aria-current="page"]').innerText(), label, route + ' current nav item'); };
    await current('/maps.html', 'MAPAS'); await current('/code.html', 'CÓDIGO'); await current('/blog.html', 'BITÁCORA'); await current(FERIA, 'BITÁCORA');

    // --- maps ---
    await page.goto(base + '/maps.html', { waitUntil: 'networkidle' });
    assert.equal(await page.locator('.plate').count(), 5);
    for (const id of ['san-cristobal', 'memoria-territorial', 'conmapas-cotidiano', 'conmapas-ferias', 'conmapas-micheladas', 'conmapas-ipec'])
      assert.equal(await page.locator('#' + id).count(), 1, 'maps anchor #' + id);
    assert.equal(await page.locator('.plate .ct').first().evaluate(e => getComputedStyle(e).position), 'sticky');
    for (const href of await page.locator('.plate .im').evaluateAll(a => a.map(l => l.href)))
      assert.equal((await page.request.get(href)).status(), 200, 'full-size image ' + href);
    assert((await page.locator('#conmapas-ferias a[href$="la-feria-queda-a-quince-minutos.html"]').count()) === 1, 'map links to its article');

    // --- code ---
    await page.goto(base + '/code.html', { waitUntil: 'networkidle' });
    assert.equal(await page.locator('.proj[id]').count(), projects.length);
    for (const p of projects) {
      assert.equal(await page.locator('[id="' + p.id + '"]').count(), 1, 'project #' + p.id);
      assert((await page.locator('[id="' + p.id + '"]').innerText()).includes(p.detail), 'detail of ' + p.id);
      assert.equal(await page.locator('[id="' + p.id + '"] a[href="' + p.repo + '"]').count(), 1, 'repo of ' + p.id);
    }
    for (const p of projects.filter(p => p.article)) assert.equal(await page.locator('[id="' + p.id + '"] a[href$="' + p.article + '"]').count(), 1, 'article link of ' + p.id);
    assert.equal(await page.locator('.toc a').count(), projects.length + 1);
    assert(await page.locator('.toc a').evaluateAll(a => a.every(l => document.getElementById(decodeURIComponent(l.hash.slice(1))))), 'index targets exist');
    assert.equal(await page.locator('#experimentos ~ .proj').count(), 3, 'experiments');
    assert.equal(await page.locator('.proj[id] .sy.full').count(), projects.filter(p => p.demo).length, 'projects with an open application');

    // --- blog and posts ---
    await page.goto(base + '/blog.html', { waitUntil: 'networkidle' });
    assert.equal(await page.locator('.posts li').count(), posts.length + 1, 'posts plus the publication');
    assert.equal(await page.locator('#investigacion a').getAttribute('href'), 'https://doi.org/10.4995/raet.2017.7931');
    assert((await page.locator('.posts li a').first().getAttribute('href')).endsWith(LUZ), 'newest post listed first');
    await page.locator('.posts li a[href$="' + FERIA + '"]').click(); await page.waitForURL('**' + FERIA);
    assert.match(await page.locator('.pm').innerText(), /\d+ MIN · \d+ PALABRAS/);
    const bar = () => page.locator('.readbar').evaluate(b => new DOMMatrix(getComputedStyle(b).transform).a);
    assert(await bar() < 0.2, 'reading bar starts empty');
    await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight)); await page.waitForTimeout(300);
    assert(await bar() > 0.9, 'reading bar fills at the end');
    assert(await page.locator('.prose a[href$="/maps.html#conmapas-cotidiano"]').count() === 1, 'post links to the archive');
    await page.goto(base + LUZ, { waitUntil: 'networkidle' });
    assert(await page.locator('.prose table').count() >= 1 && await page.locator('.prose table').first().evaluate(t => getComputedStyle(t).overflowX === 'auto'), 'wide tables scroll inside the article');
    assert.equal(await page.locator('.nav2 a[aria-current="page"]').innerText(), 'BITÁCORA');
    await page.goto(base + TUTORIAL, { waitUntil: 'networkidle' });
    assert(await page.locator('.prose pre').evaluateAll(a => a.length > 0 && a.every(p => p.tabIndex === 0)), 'code blocks are keyboard scrollable');

    // --- privacy ---
    await page.goto(base + '/privacidad.html', { waitUntil: 'networkidle' });
    assert.equal(await page.locator('.priv section').count(), 9);
    const policy = await page.locator('.priv').innerText();
    for (const t of ['Ley N° 19.628', 'Formspree', 'GitHub Pages', 'no utiliza cookies', 'acceso, rectificación, cancelación y oposición', '15 de octubre de 2027'])
      assert(policy.includes(t), 'privacy mentions: ' + t);
    assert(!/ubicación del dispositivo|Ubicarme/i.test(policy), 'the policy no longer describes the retired geolocation control');
    assert((await page.locator('.priv a[href^="mailto:"]').count()) >= 2);
    assert.deepEqual(await page.evaluate(() => [document.cookie, Object.keys(localStorage).length]), ['', 0], 'no cookies and nothing stored by default');

    // --- 404 ---
    assert.deepEqual(problems, [], 'no script or network errors on real pages');
    const missing = await page.goto(base + '/no-existe-esta-ruta/'); assert.equal(missing.status(), 404);
    assert((await page.locator('h1').innerText()).includes('Esta ruta no lleva'));
    assert.equal(await page.locator('meta[name="robots"]').getAttribute('content'), 'noindex, follow');
    // the only expected errors come from the deliberate request to a missing route
    assert.deepEqual(problems.filter(p => !p.includes('no-existe-esta-ruta') && !p.includes('status of 404')), [], 'no script or network errors');
    await context.close();

    // --- widths ---
    const sizes = await browser.newContext(); const sp = await sizes.newPage();
    for (const width of [320, 375, 768, 1024, 1440, 1920]) {
      await sp.setViewportSize({ width, height: 900 });
      for (const route of routes) { await sp.goto(base + route, { waitUntil: 'networkidle' }); await noOverflow(sp, route + ' ' + width); }
    }
    await sp.setViewportSize({ width: 375, height: 812 });
    for (const route of routes) { await sp.goto(base + route, { waitUntil: 'networkidle' }); await scrollThrough(sp); await axe(sp, route + ' 375'); }
    await sizes.close();

    // --- reduced motion and no JavaScript ---
    const calm = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' }); const cp = await calm.newPage();
    for (const route of routes) { await cp.goto(base + route, { waitUntil: 'networkidle' }); await scrollThrough(cp); assert.equal(await cp.locator('[data-r]:not(.in)').count(), 0, route + ' reduced motion'); }
    await calm.close();
    const plain = await browser.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false }); const pp = await plain.newPage();
    for (const route of routes) {
      await pp.goto(base + route);
      assert(await pp.locator('h1').evaluate(h => h.getBoundingClientRect().height > 20 && [...h.querySelectorAll('.l > span')].every(s => getComputedStyle(s).transform === 'none')), route + ' h1 readable without JS');
      assert(await pp.locator('[data-r]').evaluateAll(a => a.every(e => getComputedStyle(e).opacity === '1' && getComputedStyle(e).clipPath === 'none')), route + ' nothing hidden without JS');
    }
    await plain.close();

    console.log('PASS: maps, code, blog, posts, privacy, 404; six widths, reduced motion, no-JS, axe on ' + routes.length + ' pages.');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });

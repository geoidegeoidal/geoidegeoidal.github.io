// Home page: projection film, data-driven sections, carousel, contact form, motion preference,
// geolocation, world map, reduced motion, no-JS, responsive widths and accessibility.
const fs = require('node:fs'), path = require('node:path');
const { assert, base, launch, watch, noOverflow, scrollThrough, axe, ink } = require('./helpers.cjs');
const data = f => JSON.parse(fs.readFileSync(path.join(__dirname, '../_data', f), 'utf8'));
const projects = data('projects.json'), tools = data('technologies.json'), jobs = data('trajectory.json');

(async () => {
  const browser = await launch();
  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage(), problems = watch(page);
    await page.goto(base + '/', { waitUntil: 'networkidle' });
    assert.equal(await page.locator('h1').count(), 1, 'one h1');
    // logo «JU · Meridiano» in the film bar, the section nav and the footer, drawn in the favicon lime
    for (const sel of ['.bar .ju .logo', '.nav2 .ju .logo', '.fmark .logo'])
      assert.equal(await page.locator(sel).evaluate(s => getComputedStyle(s).color), 'rgb(214, 222, 89)', sel + ' in lime');
    assert.equal(await page.locator('.nav2 .ju').getAttribute('aria-label'), 'Jorge Ulloa Roa, inicio');
    assert.equal(await page.locator('.steps button[aria-current]').evaluate(b => getComputedStyle(b, '::before').backgroundColor), 'rgb(214, 222, 89)', 'current scene marker');

    // --- film: intro fills the table, then four scenes follow the scroll ---
    await page.waitForTimeout(2300);
    assert(await ink(page, '#map') > 1500, 'table drawn on the canvas');
    const goScene = s => page.evaluate(n => { const f = document.querySelector('.film'), st = document.querySelector('.stage'); scrollTo(0, f.offsetTop + (f.offsetHeight - st.offsetHeight) * (n / 3.35)); }, s);
    const expected = ['Ninguna · tabla', 'Plate carrée', 'Ortográfica', 'Ortográfica · norte a la izquierda'];
    const headings = ['Antes del mapa', 'Cada dato', 'Otra proyección,', 'Chile,'];
    for (let s = 0; s < 4; s++) {
      await goScene(s);
      await page.waitForFunction(n => document.querySelector('.text section.on')?.dataset.s === String(n), s);
      await page.waitForFunction(t => document.getElementById('lg-proj').textContent === t, expected[s]);
      assert((await page.locator('.text section.on').innerText()).includes(headings[s]), 'scene heading ' + s);
      assert.equal(await page.locator('.steps button[aria-current="step"]').getAttribute('data-go'), String(s));
      assert.equal(await page.locator('.locate').isVisible(), s === 2, 'locate control only on the globe');
      assert.equal(await page.locator('#map').evaluate(c => c.classList.contains('drag')), s === 2);
    }
    await page.waitForFunction(() => document.getElementById('lg-src').textContent === 'Natural Earth 1:10m');
    await page.waitForTimeout(1600);
    assert(await ink(page, '#map') > 2500, 'territory drawn');
    assert.match(await page.locator('#lg-cen').innerText(), /° ?\d\d′ S · \d+°\d\d′ O/i, 'legend centre');

    // cursor readout is a real inverse projection
    await goScene(1); await page.waitForFunction(() => document.getElementById('lg-proj').textContent === 'Plate carrée');
    await page.waitForTimeout(1500);
    const box = await page.locator('#map').boundingBox();
    await page.mouse.move(box.x + box.width * 0.67, box.y + box.height * 0.47);
    await page.waitForFunction(() => /\d+°\d\d′ [NS] · \d+°\d\d′ [EO]/.test(document.getElementById('lg-cur').textContent));

    // --- sections come from _data ---
    await scrollThrough(page);
    assert.equal(await page.locator('.page [data-r]:not(.in):not(.sheet)').count(), 0, 'every reveal fired');
    assert(await page.locator('.nav2').evaluate(n => n.classList.contains('show')), 'section nav shown after the film');
    for (const id of ['bio', 'proyectos', 'experiencia', 'cursos', 'conmapas', 'tech', 'contacto', 'storytelling-11s'])
      assert.equal(await page.locator('#' + id).count(), 1, 'anchor #' + id);
    const featured = projects.filter(p => p.featured);
    assert.equal(await page.locator('.proj.feat').count(), featured.length, 'featured projects');
    assert.equal(await page.locator('.plist li').count(), projects.length - featured.length, 'other projects');
    for (const p of featured) assert((await page.locator('.feats').innerText()).includes(p.detail), 'detail of ' + p.id);
    assert(await page.locator('.shot img').evaluate(i => i.complete && i.naturalWidth > 0), 'project capture loaded');
    for (const p of featured.filter(p => p.article)) assert.equal(await page.locator('.feats a[href$="' + p.article + '"]').count(), 1, 'article link of ' + p.id);
    assert.equal(await page.locator('.jobs li').count(), jobs.length, 'trajectory rows');
    assert.equal(await page.locator('.jobs .track i.now').count(), jobs.filter(j => !j.end).length, 'current roles');
    assert(await page.locator('.jobs .track i').evaluateAll(a => a.every(i => i.getBoundingClientRect().width > 2)), 'timeline bars have width');
    assert.deepEqual(await page.locator('.stats dd').allInnerTexts(), ['+120', '6', '10+', '4,9/5'].map(t => t), 'course figures');
    const all = tools.flatMap(g => g.tools);
    assert.equal(await page.locator('.tg li').count(), all.length, 'tools');
    assert.equal(await page.locator('.tg .sy.full').count(), all.filter(t => t.level === 'Avanzado').length, 'advanced symbols');
    assert.equal(await page.locator('.tg .sy.half').count(), all.filter(t => t.level === 'Intermedio').length, 'intermediate symbols');
    assert(await page.locator('.page img:not(.sheet img)').evaluateAll(a => a.every(i => i.complete && i.naturalWidth > 0)), 'images loaded');
    assert(await page.locator('a[target="_blank"]').evaluateAll(a => a.every(l => /noopener/.test(l.rel))), 'external links are safe');

    // --- carousel without a scrollbar ---
    const strip = page.locator('.strip'); await strip.scrollIntoViewIfNeeded();
    assert.equal(await strip.evaluate(e => getComputedStyle(e).scrollbarWidth), 'none');
    const counter = () => page.locator('.cn').innerText();
    assert.equal(await counter(), '01'); assert(await page.locator('[data-dir="-1"]').isDisabled());
    await page.locator('[data-dir="1"]').click();
    await page.waitForFunction(() => document.querySelector('.cn').textContent === '02');
    assert.equal(await page.locator('.ck').innerText(), 'MEMORIA');
    assert.equal(await page.locator('.cticks button[aria-current]').getAttribute('data-go'), '1');
    await strip.focus(); await page.keyboard.press('ArrowRight');
    await page.waitForFunction(() => document.querySelector('.cn').textContent === '03');
    await page.locator('.cticks button[data-go="4"]').click();
    await page.waitForFunction(() => document.querySelector('.cn').textContent === '05');
    assert(await page.locator('[data-dir="1"]').isDisabled(), 'next disabled on the last sheet');
    await page.waitForFunction(() => document.querySelectorAll('.sheet:not(.in)').length === 0);
    assert(await page.locator('.sheet img').evaluateAll(a => a.every(i => i.complete && i.naturalWidth > 0)), 'every sheet loaded');
    assert(await page.locator('.sheet.act figcaption').isVisible());

    // --- contact form: success and failure against a stubbed endpoint ---
    const form = page.locator('#contacto form');
    assert.equal(await form.getAttribute('action'), 'https://formspree.io/f/meoykkbn');
    assert((await page.locator('.fnote a').getAttribute('href')).endsWith('/privacidad.html'));
    let status = 200;
    await page.route('https://formspree.io/**', r => r.fulfill({ status, contentType: 'application/json', body: '{"ok":true}' }));
    const fill = async () => { await page.fill('#name', 'Prueba'); await page.fill('#email', 'prueba@example.com'); await page.fill('#message', 'Mensaje de prueba automatizada.'); };
    await fill(); await form.locator('[type=submit]').click();
    await page.waitForFunction(() => document.getElementById('form-status').textContent === 'Gracias. Tu mensaje se envió correctamente.');
    assert.equal(await page.inputValue('#name'), '', 'form reset after success');
    status = 500; await fill(); await form.locator('[type=submit]').click();
    await page.waitForFunction(() => document.getElementById('form-status').textContent.startsWith('No pudimos confirmar el envío'));
    assert.equal(await page.inputValue('#message'), 'Mensaje de prueba automatizada.', 'data kept after a failed send');
    assert(await page.locator('#name').evaluate(e => e.required) && await page.locator('#email').evaluate(e => e.type === 'email'));

    // --- world map and hidden arcade ---
    await page.locator('[data-world] canvas').scrollIntoViewIfNeeded(); await page.waitForTimeout(2600);
    assert(await ink(page, '[data-world] canvas') > 1200, 'world map drawn');
    const wb = await page.locator('[data-world] canvas').boundingBox();
    await page.mouse.move(wb.x + wb.width * 0.5, wb.y + wb.height * 0.5);
    await page.waitForFunction(() => /Cursor \d+°\d\d′ [NS] · \d+°\d\d′ [EO]/.test(document.querySelector('.wc').textContent));
    await page.locator('#secret-trigger').click();
    await page.locator('#snake-dialog[open]').waitFor(); await page.keyboard.press('Escape');
    await page.waitForFunction(() => !document.getElementById('snake-dialog').open);

    // --- accessibility with everything revealed ---
    await axe(page, 'home 1440');
    // the only expected error is the stubbed 500 from the failed-send case above
    assert.deepEqual(problems.filter(p => !p.includes('status of 500')), [], 'no script or network errors');

    // --- pause motion is stored and survives the reload ---
    await page.locator('#motion-toggle').click(); await page.waitForLoadState('networkidle');
    assert(await page.evaluate(() => document.documentElement.classList.contains('no-motion') && localStorage.getItem('portfolio-motion') === 'off'));
    assert.equal(await page.locator('#motion-toggle').innerText(), 'ACTIVAR MOVIMIENTO');
    await page.locator('#motion-toggle').click(); await page.waitForLoadState('networkidle');
    assert(await page.evaluate(() => !document.documentElement.classList.contains('no-motion')));
    await context.close();

    // --- geolocation: granted, then denied ---
    const geo = await browser.newContext({ viewport: { width: 1440, height: 900 }, permissions: ['geolocation'], geolocation: { latitude: 48.85, longitude: 2.35 } });
    const gp = await geo.newPage(), gerr = watch(gp);
    await gp.goto(base + '/', { waitUntil: 'networkidle' });
    const toGlobe = p => p.evaluate(() => { const f = document.querySelector('.film'), st = document.querySelector('.stage'); scrollTo(0, f.offsetTop + (f.offsetHeight - st.offsetHeight) * (2 / 3.35)); });
    await toGlobe(gp); await gp.locator('#locate').waitFor({ state: 'visible' }); await gp.waitForTimeout(1200);
    await gp.locator('#locate').click();
    await gp.waitForFunction(() => document.getElementById('locate-status').textContent === 'Ubicación marcada · no se guarda');
    assert.equal(await gp.locator('#locate').innerText(), 'ACTUALIZAR MI UBICACIÓN');
    await gp.waitForFunction(() => { const m = document.getElementById('lg-cen').textContent.match(/^(\d+)°(\d\d)′ N/); return m && Math.abs(+m[1] + m[2] / 60 - 48.85) < 1; }, null, { timeout: 8000 });
    assert.deepEqual(gerr, []); await geo.close();
    const denied = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const dp = await denied.newPage(); await dp.goto(base + '/', { waitUntil: 'networkidle' });
    await toGlobe(dp); await dp.locator('#locate').waitFor({ state: 'visible' }); await dp.locator('#locate').click();
    await dp.waitForFunction(() => /Permiso no concedido|No pudimos obtener/.test(document.getElementById('locate-status').textContent), null, { timeout: 15000 });
    assert(await dp.locator('#locate').isEnabled(), 'control usable again after a refusal'); await denied.close();

    // --- reduced motion: nothing hidden behind an animation ---
    const calm = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    const cp = await calm.newPage(), cerr = watch(cp);
    await cp.goto(base + '/', { waitUntil: 'networkidle' }); await scrollThrough(cp);
    assert.equal(await cp.locator('.page [data-r]:not(.in):not(.sheet)').count(), 0);
    assert(await cp.locator('#proyectos h2 .l > span').evaluateAll(a => a.every(s => getComputedStyle(s).transform === 'none')), 'headings settled');
    assert.equal(await cp.locator('#state span:not(.lit)').count(), 0, 'statement fully lit');
    assert.deepEqual(cerr, []); await calm.close();

    // --- no JavaScript: the content is all there ---
    const plain = await browser.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false });
    const pp = await plain.newPage(); await pp.goto(base + '/');
    assert(await pp.locator('h1').isVisible()); assert(await pp.locator('.nojs-globe').isVisible(), 'static globe without JS');
    for (const sel of ['#bio h2', '#proyectos h2', '#experiencia h2', '#cursos h2', '#conmapas h2', '#tech h2', '#contacto h2'])
      assert(await pp.locator(sel).evaluate(h => { const r = h.getBoundingClientRect(); return r.height > 20 && [...h.querySelectorAll('.l > span')].every(s => getComputedStyle(s).transform === 'none'); }), sel + ' readable without JS');
    assert(await pp.locator('.page [data-r]').evaluateAll(a => a.every(e => getComputedStyle(e).opacity === '1')), 'nothing waits for a reveal');
    assert(await pp.locator('.strip').evaluate(e => e.scrollWidth > e.clientWidth), 'carousel scrolls natively');
    assert.equal(await pp.locator('.cc').isVisible(), false);
    assert(await pp.locator('.film').evaluate(f => f.getBoundingClientRect().height <= innerHeight + 1), 'film does not reserve scroll space');
    assert.equal(await pp.locator('#contacto form').getAttribute('method'), 'post'); await plain.close();

    // --- widths ---
    const sizes = await browser.newContext(); const sp = await sizes.newPage();
    for (const width of [320, 375, 768, 1024, 1440, 1920]) {
      await sp.setViewportSize({ width, height: 900 }); await sp.goto(base + '/', { waitUntil: 'networkidle' });
      await noOverflow(sp, 'home ' + width);
      const t = await sp.locator('.text section.on h1').boundingBox();
      assert(t.x >= 0 && t.x + t.width <= width + 1, 'film headline inside the screen at ' + width);
    }
    await sp.setViewportSize({ width: 375, height: 812 }); await sp.goto(base + '/', { waitUntil: 'networkidle' }); await scrollThrough(sp);
    await axe(sp, 'home 375'); await sizes.close();

    console.log('PASS: home film, data sections, carousel, form, motion preference, geolocation, world map, reduced motion, no-JS, six widths, axe.');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });

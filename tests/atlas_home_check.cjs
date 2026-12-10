// Home page: woven hero, quote, data-driven sections, carousel, contact form, motion preference,
// world map, reduced motion, no-JS, responsive widths and accessibility.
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
    // logo «JU · Meridiano» in the section nav and the footer, drawn in the favicon lime
    for (const sel of ['.nav2 .ju .logo', '.fmark .logo'])
      assert.equal(await page.locator(sel).evaluate(s => getComputedStyle(s).color), 'rgb(214, 222, 89)', sel + ' in lime');
    assert.equal(await page.locator('.nav2 .ju').getAttribute('aria-label'), 'Jorge Ulloa Roa, inicio');
    assert(await page.locator('.nav2').isVisible(), 'section nav visible from the start');

    // --- hero: name, calls to action, woven map and a real cursor readout ---
    assert.match(await page.locator('h1').innerText(), /^Jorge\s+Ulloa Roa\.$/, 'the headline is the owner\'s name');
    assert.equal(await page.locator('.hero .btn:not(.ghost)').getAttribute('href'), '#proyectos');
    assert.equal(await page.locator('.hero .btn.ghost').getAttribute('href'), '#contacto');
    await page.waitForTimeout(2300);
    assert(await ink(page, '#weave') > 1500, 'woven map drawn');
    assert.match(await page.locator('#hero-res').innerText(), /^\d+ km$/i, 'cell size readout');
    const box = await page.locator('#weave').boundingBox();
    await page.mouse.move(box.x + box.width * 0.7, box.y + box.height * 0.5);
    await page.waitForFunction(() => /\d+°\d\d′ [NS] · \d+°\d\d′ [EO]/.test(document.getElementById('hero-cur').textContent));
    // south is up: moving the cursor down the screen reads a more northern latitude
    const lat = async y => { await page.mouse.move(box.x + box.width * 0.7, box.y + box.height * y); await page.waitForTimeout(60); const m = (await page.locator('#hero-cur').innerText()).match(/^(\d+)°(\d\d)′ ([NS])/); return (m[3] === 'S' ? -1 : 1) * (+m[1] + m[2] / 60); };
    assert(await lat(0.3) < await lat(0.7), 'inverse projection with the south on top');

    // --- sections come from _data ---
    await scrollThrough(page);
    assert.equal(await page.locator('.page [data-r]:not(.in):not(.sheet)').count(), 0, 'every reveal fired');
    // --- quote and colour bands ---
    assert.equal((await page.locator('.cita blockquote').innerText()).replace(/\s+/g, ' ').trim(), '…con una modestia servicial a contar la tierra que les sostiene…', 'quote text');
    assert(/gabriela mistral/i.test(await page.locator('.cita figcaption').innerText()), 'quote attribution');
    assert(await page.locator('.cita .wd').evaluateAll(a => a.every(w => getComputedStyle(w).opacity === '1')), 'every word of the quote lit');
    assert(await ink(page, '#chile') > 150, 'strip of Chile drawn');
    assert.equal(await page.locator('#proyectos .band').evaluate(b => getComputedStyle(b).backgroundColor), 'rgb(52, 70, 214)', 'work band');
    assert.equal(await page.locator('#contacto .band').evaluate(b => getComputedStyle(b).backgroundColor), 'rgb(238, 106, 53)', 'contact band');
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
    const today = new Date(), now = today.getFullYear() + today.getMonth() / 12;
    assert.equal(await page.locator('.jobs .track b').count(), jobs.reduce((n, j) => n + Math.floor((j.end ?? now) - j.start + 0.0001), 0), 'one knot per completed year');
    assert(await page.locator('.jobs .track b').evaluateAll(a => a.every(k => { const t = k.parentElement.getBoundingClientRect(), r = k.getBoundingClientRect(); return r.left >= t.left - 8 && r.right <= t.right + 8; })), 'knots sit on their track');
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

    // --- reduced motion: nothing hidden behind an animation ---
    const calm = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    const cp = await calm.newPage(), cerr = watch(cp);
    await cp.goto(base + '/', { waitUntil: 'networkidle' }); await cp.waitForTimeout(400);
    assert(await ink(cp, '#weave') > 1500, 'woven map drawn at once without motion');
    assert.equal(await cp.locator('.hero h1').evaluate(h => getComputedStyle(h).animationName), 'none', 'no entrance animation');
    await scrollThrough(cp);
    assert.equal(await cp.locator('.page [data-r]:not(.in):not(.sheet)').count(), 0);
    assert(await cp.locator('#proyectos h2 .l > span').evaluateAll(a => a.every(s => getComputedStyle(s).transform === 'none')), 'headings settled');
    assert.equal(await cp.locator('#state span:not(.lit)').count(), 0, 'statement fully lit');
    assert.deepEqual(cerr, []); await calm.close();

    // --- no JavaScript: the content is all there ---
    const plain = await browser.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false });
    const pp = await plain.newPage(); await pp.goto(base + '/');
    assert(await pp.locator('h1').isVisible()); assert(await pp.locator('.nojs-map').isVisible(), 'static map without JS');
    assert(await pp.locator('.cita .wd').evaluateAll(a => a.every(w => getComputedStyle(w).opacity === '1')), 'quote readable without JS');
    assert.equal(await pp.locator('#chile').isVisible(), false, 'empty canvas hidden without JS');
    for (const sel of ['#bio h2', '#proyectos h2', '#experiencia h2', '#cursos h2', '#conmapas h2', '#tech h2', '#contacto h2'])
      assert(await pp.locator(sel).evaluate(h => { const r = h.getBoundingClientRect(); return r.height > 20 && [...h.querySelectorAll('.l > span')].every(s => getComputedStyle(s).transform === 'none'); }), sel + ' readable without JS');
    assert(await pp.locator('.page [data-r]').evaluateAll(a => a.every(e => getComputedStyle(e).opacity === '1')), 'nothing waits for a reveal');
    assert(await pp.locator('.strip').evaluate(e => e.scrollWidth > e.clientWidth), 'carousel scrolls natively');
    assert.equal(await pp.locator('.cc').isVisible(), false);
    assert.equal(await pp.locator('#contacto form').getAttribute('method'), 'post'); await plain.close();

    // --- widths ---
    const sizes = await browser.newContext(); const sp = await sizes.newPage();
    for (const width of [320, 375, 768, 1024, 1440, 1920]) {
      await sp.setViewportSize({ width, height: 900 }); await sp.goto(base + '/', { waitUntil: 'networkidle' });
      await noOverflow(sp, 'home ' + width);
      const t = await sp.locator('.hero h1').boundingBox();
      assert(t.x >= 0 && t.x + t.width <= width + 1, 'headline inside the screen at ' + width);
      for (const b of await sp.locator('.hero .btn').all()) { const r = await b.boundingBox(); assert(r.x >= 0 && r.x + r.width <= width + 1 && r.height >= 44, 'hero button usable at ' + width); }
    }
    await sp.setViewportSize({ width: 375, height: 812 }); await sp.goto(base + '/', { waitUntil: 'networkidle' }); await scrollThrough(sp);
    await axe(sp, 'home 375'); await sizes.close();

    console.log('PASS: home hero, quote, data sections, carousel, form, motion preference, world map, reduced motion, no-JS, six widths, axe.');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });

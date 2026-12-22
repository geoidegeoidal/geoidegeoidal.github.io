// Cover and Jorge panel: two paths, deck, old anchors, data sections, arcade, reduced motion, no-JS, widths and accessibility.
const fs = require('node:fs'), path = require('node:path');
const { assert, base, launch, watch, noOverflow, loadImages, clipped, each, axe } = require('./helpers.cjs');
const data = f => JSON.parse(fs.readFileSync(path.join(__dirname, '../_data', f), 'utf8'));
const tools = data('technologies.json'), jobs = data('trajectory.json'), panels = data('panels.json');

(async () => {
  const browser = await launch();
  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage(), problems = watch(page);
    await page.goto(base + '/', { waitUntil: 'networkidle' });
    assert.equal(await page.locator('h1').count(), 1, 'one h1');
    assert.equal(await page.locator('h1').innerText(), 'Jorge Ulloa Roa', "the headline is the owner's name");

    // --- deck: five panels, always in sight, the open one marked ---
    assert.deepEqual(await page.locator('.tab').allInnerTexts(), panels.map(p => p.name));
    assert.deepEqual(await page.locator('.tab').evaluateAll(a => a.map(t => new URL(t.href).pathname)), panels.map(p => p.url));
    assert.equal(await page.locator('.tab[aria-current="page"]').innerText(), 'Jorge');
    const inView = () => page.locator('.tab').evaluateAll(a => a.every(t => { const r = t.getBoundingClientRect(); return r.top === 0 && r.left >= 0 && r.right <= innerWidth + 1; }));
    assert(await inView(), 'every panel visible at the top');
    await page.evaluate(() => scrollTo(0, 1800)); assert(await inView(), 'every panel visible after scrolling'); await page.evaluate(() => scrollTo(0, 0));

    // --- cover: one face, two inks, two answers ---
    assert.deepEqual(await page.locator('.half').evaluateAll(a => a.map(h => [new URL(h.href).pathname, h.querySelector('b').textContent])), [['/trabajo/', 'Necesito un geógrafo'], ['/cursos/', 'Quiero aprender']]);
    const inks = await page.locator('.half').evaluateAll(a => a.map(h => getComputedStyle(h).backgroundImage.match(/url\("(.+)"\)/)[1]));
    assert.equal(new Set(inks).size, 2); for (const u of inks) assert.equal((await page.request.get(u)).status(), 200, u);
    for (const [x, target] of [[0.2, '/trabajo/'], [0.8, '/cursos/']]) {
      const box = await page.locator('.cover').boundingBox();
      await page.mouse.click(box.x + box.width * x, box.y + box.height * 0.5); await page.waitForURL(base + target); await page.goBack(); await page.waitForURL(base + '/');
    }

    // --- sections come from _data, and the owner's copy is complete ---
    assert.equal(await page.locator('.jb').count(), jobs.length, 'trajectory rows');
    assert.equal(await page.locator('.jb.n').count(), jobs.filter(j => !j.end).length, 'current roles');
    assert(await page.locator('.jb i').evaluateAll(a => a.every(i => { const r = i.getBoundingClientRect(), p = i.parentElement.getBoundingClientRect(); return r.width > 2 && r.left >= p.left - 1 && r.right <= p.right + 1; })), 'periods drawn inside the axis');
    const text = (await page.locator('main').innerText()).replace(/\s+/g, ' ');
    for (const j of jobs) for (const k of ['org', 'role', 'summary']) assert(text.includes(j[k]), 'trajectory: ' + j[k]);
    for (const t of tools.flatMap(g => g.tools)) assert(text.includes(t.name) && text.includes(t.level + '. ' + t.use), 'tool: ' + t.name);
    assert.equal(await page.locator('.tl li').count(), tools.flatMap(g => g.tools).length, 'tools');
    for (const t of ['más de 8 años', 'acceso a locales de votación', 'En ConMapas exploro otra parte de la geografía', 'Si tú tampoco ves las cosas como todo el mundo', 'M. A. Peña', 'no una certificación']) assert(text.includes(t), 'owner copy: ' + t);
    assert.equal(await page.locator('blockquote').innerText(), '…con una modestia servicial a contar la tierra que les sostiene…', 'quote text');
    assert.match(await page.locator('figcaption').innerText(), /Gabriela Mistral.*27 de abril de 1941/);
    assert.equal(await page.locator('#terminal a').evaluate(a => new URL(a.href).pathname), '/terminal.html');
    assert.equal(await page.locator('.foot .mark .logo').count(), 1, 'JU logo');
    assert(await page.locator('a[target="_blank"]').evaluateAll(a => a.every(l => /noopener/.test(l.rel))), 'external links are safe');
    assert.deepEqual(await loadImages(page), [], 'images loaded');

    // --- hidden arcade ---
    await page.locator('#secret-trigger').click(); await page.locator('#snake-dialog[open]').waitFor();
    const arcade = await page.locator('#snake-dialog').boundingBox(); assert(Math.abs(arcade.x + arcade.width / 2 - 720) < 12 && Math.abs(arcade.y + arcade.height / 2 - 450) < 12, 'arcade dialog centred');
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => !document.getElementById('snake-dialog').open);
    assert.deepEqual(await page.evaluate(() => [document.cookie, localStorage.length, sessionStorage.length]), ['', 0, 0], 'nothing stored');
    await axe(page, 'home 1440'); assert.deepEqual(problems, [], 'no script or network errors');

    // --- keyboard: skip link first, then the five panels ---
    await page.goto(base + '/'); await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement.className), 'skip');
    for (const p of panels) { await page.keyboard.press('Tab'); assert.equal(await page.evaluate(() => document.activeElement.innerText), p.name); }

    // --- anchors of the former single-page home ---
    for (const [hash, target] of [['proyectos', '/trabajo/'], ['cursos', '/cursos/'], ['conmapas', '/conmapas/'], ['contacto', '/contacto/'], ['storytelling-11s', '/trabajo/once-de-septiembre/']]) {
      const p = await context.newPage(); await p.goto(base + '/#' + hash); await p.waitForURL(base + target); await p.close();
    }
    for (const id of ['bio', 'experiencia', 'tech']) assert.equal(await page.locator('#' + id).count(), 1, 'anchor #' + id);
    const live = await context.newPage(); await live.goto(base + '/'); await live.evaluate(() => { location.hash = 'cursos'; }); await live.waitForURL(base + '/cursos/'); await live.close();
    const odd = await context.newPage(); await odd.goto(base + '/#constructor'); assert.equal(new URL(odd.url()).pathname, '/', 'unknown anchors stay'); await context.close();

    // --- reduced motion and no JavaScript ---
    const calm = await browser.newPage({ reducedMotion: 'reduce' }); await calm.goto(base + '/');
    assert(await calm.locator('.half').first().evaluate(h => parseFloat(getComputedStyle(h).transitionDuration) < 0.01), 'no transitions with reduced motion'); await calm.close();
    const plain = await browser.newContext({ javaScriptEnabled: false }), pp = await plain.newPage(); await pp.goto(base + '/');
    assert(await pp.locator('.half').first().isVisible() && await pp.locator('#tech').isVisible());
    await pp.locator('.half.a .lab').click(); assert.equal(new URL(pp.url()).pathname, '/trabajo/', 'cover works without JS'); await plain.close();

    // --- phones lying down: both answers in sight ---
    for (const [width, height] of [[844, 390], [667, 375], [932, 430]]) {
      const c = await browser.newContext({ viewport: { width, height } }), p = await c.newPage(); await p.goto(base + '/');
      assert(await p.locator('.lab').evaluateAll(a => a.every(l => l.getBoundingClientRect().bottom <= innerHeight + 1)), 'answers in sight at ' + width + 'x' + height);
      const h1 = await p.locator('h1').boundingBox(), lab = await p.locator('.lab').first().boundingBox(); assert(h1.y + h1.height <= lab.y, 'name above the answers at ' + width); await c.close();
    }

    // --- widths ---
    await each([320, 375, 650, 768, 861, 1024, 1440, 1920], 4, async width => {
      const sized = await browser.newContext({ viewport: { width, height: width < 700 ? 800 : 900 } }), p = await sized.newPage(); await p.goto(base + '/', { waitUntil: 'networkidle' });
      await noOverflow(p, 'home ' + width); assert.deepEqual(await clipped(p), [], 'clipped text at ' + width);
      const cover = await p.locator('.cover').boundingBox(), h1 = await p.locator('h1').boundingBox();
      assert(h1.x >= cover.x - 1 && h1.x + h1.width <= cover.x + cover.width + 1, 'name inside the cover at ' + width);
      const fit = await p.locator('.lab').evaluateAll(a => a.map(l => { const r = l.getBoundingClientRect(); return [...l.children].every(c => { const g = document.createRange(); g.selectNodeContents(c); const q = g.getBoundingClientRect(); return q.left >= r.left && q.right <= r.right && q.bottom <= r.bottom + 1; }); }));
      assert.deepEqual(fit, [true, true], 'cover labels fit at ' + width);
      if (width === 375) await axe(p, 'home 375');
      await sized.close();
    });
    console.log('PASS: cover, deck, data sections, owner copy, arcade, old anchors, keyboard, reduced motion, no-JS, eight widths, axe.');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });

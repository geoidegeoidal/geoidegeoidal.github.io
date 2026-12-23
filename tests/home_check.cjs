// Home content: every block comes from _data, tools, maps, bootcamp viewer, menu, arcade, keyboard and accessibility.
const fs = require('node:fs'), path = require('node:path');
const { assert, base, launch, watch, loadImages, axe } = require('./helpers.cjs');
const data = f => JSON.parse(fs.readFileSync(path.join(__dirname, '../_data', f), 'utf8'));
const home = data('home.json'), nav = data('nav.json'), projects = data('projects.json'), jobs = data('trajectory.json'), conmapas = data('conmapas.json'), books = data('books.json'), levels = data('technologies.json').flatMap(g => g.tools);
const land = JSON.parse(fs.readFileSync(path.join(__dirname, '../assets/data/territorio.json'), 'utf8')), GITHUB = 'https://github.com/geoidegeoidal', BOOTCAMP = 'https://geoidegeoidal.github.io/spatial-ia-web/';
const squash = s => s.replace(/\s+/g, ' ').trim();

(async () => {
  const browser = await launch();
  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage(), problems = watch(page);
    const text = async s => squash(await page.locator(s).innerText()), hrefs = s => page.locator(s).evaluateAll(a => a.map(l => l.href));
    await page.goto(base + '/', { waitUntil: 'networkidle' });
    assert.equal(await page.locator('h1').count(), 1); assert.equal(await page.locator('h1').innerText(), 'Hola, soy Jorge');
    assert.deepEqual(await page.locator('.top nav a').evaluateAll(a => a.map(l => [l.innerText, l.hash])), nav.home, 'sections on top');
    assert(await page.locator('.top nav a').evaluateAll(a => a.every(l => document.querySelector(l.hash))), 'every section exists');

    // --- works, career and code ---
    assert.deepEqual(await page.locator('.card h2').allInnerTexts(), home.works.map(w => w.question));
    for (const [i, w] of home.works.entries()) {
      const p = projects.find(p => p.id === w.id), card = page.locator('.card').nth(i); assert(p && p.demo && p.image, w.id + ' has a demo and a capture');
      assert(squash(await card.innerText()).includes(p.short + '. ' + w.text), w.id + ' text');
      assert.deepEqual(await card.locator('a').evaluateAll(a => a.map(l => l.href)), [base + p.url, p.demo, p.repo], w.id + ' links');
    }
    assert.deepEqual(home.jobs.map(j => j.org), jobs.map(j => j.org), 'every job, in the order of the trajectory');
    const career = await text('#experiencia'); for (const j of home.jobs) assert(career.includes(j.name) && career.includes(j.role + ', ' + j.when) && career.includes(j.text), j.name);
    const bars = await page.locator('.job i').evaluateAll(a => a.map(i => { const u = i.firstChild, p = parseFloat(u.style.left), w = parseFloat(u.style.width); return [p, p + w]; }));
    assert(bars.every(([a, b]) => a >= 0 && b > a && b <= 100.01), 'periods inside the axis ' + JSON.stringify(bars));
    const g = home.github; assert.equal(g.languages.reduce((n, l) => n + l[1], 0), g.repos, 'languages add up to the repositories');
    assert.equal(await page.locator('#dt i').count(), g.repos, 'one dot per repository'); assert((await text('#codigo')).includes('Tengo ' + g.repos + ' repositorios públicos'));
    assert.deepEqual(await hrefs('.rp a'), g.picks.map(r => GITHUB + '/' + r[0])); assert((await hrefs('#codigo .bt')).includes(GITHUB));

    // --- tools: each one tells where it was used ---
    const tools = home.tools.flatMap(t => t.tools), buttons = page.locator('.ps button'); assert.equal(await buttons.count(), tools.length);
    for (const [i, t] of tools.entries()) {
      await buttons.nth(i).click(); assert.equal(await page.locator('.ps [aria-pressed=true]').count(), 1);
      const card = page.locator('#tc'); assert.equal(await card.locator('b').innerText(), t.name); assert.equal(squash(await card.locator('p').innerText()), t.text);
      assert.deepEqual(await card.locator('a').evaluateAll(a => a.map(l => l.href)), t.url ? [t.url.startsWith('/') ? base + t.url : t.url] : [], t.name + ' link');
      if (t.words) assert.equal(squash(await card.locator('.v').innerText()), squash(t.words)); else assert(await card.locator('img').evaluate(async i => { await i.decode(); return i.naturalWidth > 0; }), t.name + ' capture');
      // the level shown is the declared one
      const words = t.name === 'IA con especificaciones' ? ['Desarrollo por especificaciones'] : t.name.split(' y ').map(n => n.replace('PostGIS', 'PostgreSQL'));
      const known = levels.filter(l => words.some(w => l.name.split(' / ').includes(w)));
      if (known.length) assert.equal(known.some(l => l.level === 'Avanzado'), t.advanced, t.name + ' level');
      if (t.url && t.url.startsWith('/')) { const [route] = t.url.split('#'); assert.equal((await page.request.get(base + route)).status(), 200, t.url); }
    }
    await page.waitForTimeout(2600); assert.equal(await page.locator('#tc b').innerText(), tools.at(-1).name, 'stays on the tool the reader chose');

    // --- maps, bootcamp, books and writing ---
    const shown = home.maps.map(id => conmapas.maps.find(m => m.id === id)); assert((await text('#mapas h2')).includes(conmapas.followers + ' personas siguen mis mapas'));
    assert.deepEqual(await page.locator('#mapas li:not(.fin)').evaluateAll(a => a.map(l => [new URL(l.querySelector('a').href).pathname, l.querySelector('b').innerText, l.querySelector('span').innerText])), shown.map(m => [m.url, m.title, m.likes + ' me gusta']));
    assert.deepEqual(await hrefs('#mapas .fin a'), ['https://instagram.com/conmapas', base + '/conmapas/']);
    const camp = await text('#bootcamp'); for (const t of ['Sesión 1', 'Sesión 2', 'Sesión 3', 'más de 120 personas', 'más de 10 países', '4,9 de 5']) assert(camp.includes(t), 'bootcamp: ' + t);
    assert(!/\$|noviembre|cohorte|edición/i.test(camp), 'no dates or prices of the bootcamp on the home'); assert((await hrefs('#bootcamp a')).includes(BOOTCAMP));
    assert.equal(await page.locator('#pp i').count(), 120);
    assert.deepEqual(await page.locator('.bk a').evaluateAll(a => a.map(l => [l.href, l.querySelector('span').innerText])), books.volumes.map(b => [books.url, b.recipes + ' recetas'])); assert((await text('#libros')).includes(books.recipes + ' recetas'));
    const posts = fs.readdirSync(path.join(__dirname, '../_posts')).map(f => fs.readFileSync(path.join(__dirname, '../_posts', f), 'utf8')).map(t => (t.match(/^short: "(.+)"/m) || [])[1]).filter(Boolean);
    assert.deepEqual((await page.locator('.ln small').allInnerTexts()).sort(), posts.sort()); assert.equal(posts.length, 2);
    assert.deepEqual(await hrefs('#hola a'), [base + '/contacto/']);
    assert.equal(await page.locator('.foot .mark .logo').count(), 1, 'JU logo'); assert((await hrefs('.foot a')).includes(base + '/terminal.html'), 'the terminal is reachable');
    assert(await page.locator('a[target="_blank"]').evaluateAll(a => a.every(l => /noopener/.test(l.rel))), 'external links are safe');
    assert.deepEqual(await loadImages(page), [], 'images loaded');

    // --- the bootcamp viewer builds itself and can be used ---
    const session = async (i, address) => { await page.evaluate(i => { const d = document.querySelectorAll('#bs>div')[i]; scrollTo(0, d.getBoundingClientRect().top + scrollY - innerHeight * .2); }, i); await page.waitForFunction(([i, t]) => document.querySelector('#wi').dataset.p === '' + i && document.querySelector('#ur').textContent === t, [i, address]); };
    await session(0, 'Tu idea'); await session(1, 'localhost');
    for (const name of await page.locator('#ch button').allInnerTexts()) { await page.locator('#ch button', { hasText: name }).click(); assert.equal(+await page.locator('#cn').innerText(), land.c.find(c => c.n === name).f, name + ' markets'); assert.equal(await page.locator('#ms path.on').getAttribute('data-n'), name); }
    await session(2, 'tunombre.github.io/ferias'); assert.equal(await page.locator('#ms .pt circle').count(), land.fer.length);

    // --- hidden arcade, storage, errors ---
    await page.locator('#secret-trigger').click(); await page.locator('#snake-dialog[open]').waitFor();
    const arcade = await page.locator('#snake-dialog').boundingBox(); assert(Math.abs(arcade.x + arcade.width / 2 - 720) < 12 && Math.abs(arcade.y + arcade.height / 2 - 450) < 12, 'arcade dialog centred');
    await page.keyboard.press('Escape'); await page.waitForFunction(() => !document.getElementById('snake-dialog').open);
    assert.deepEqual(await page.evaluate(() => [document.cookie, localStorage.length, sessionStorage.length]), ['', 0, 0], 'nothing stored');
    assert.deepEqual(problems, [], 'no script or network errors');

    // --- keyboard: skip link first, and focus is never covered by a sticky card or outside the strip ---
    await page.goto(base + '/', { waitUntil: 'networkidle' }); await page.keyboard.press('Tab'); assert.equal(await page.evaluate(() => document.activeElement.className), 'skip');
    const seen = () => page.evaluate(() => { const r = document.activeElement.getBoundingClientRect(), e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return document.activeElement.contains(e); });
    for (const s of ['.card .go', '#mapas li a']) {
      const n = await page.locator(s).count(); await page.locator(s).first().focus(); let checked = 0;
      while (await page.evaluate(s => document.activeElement.closest(s.split(' ')[0]) !== null, s)) { await page.waitForTimeout(120); assert(await seen(), s + ' focus in sight, stop ' + checked); await page.keyboard.press('Tab'); checked++; }
      assert(checked >= n, s + ' stops ' + checked);
    }
    await context.close();

    // --- accessibility, with everything revealed ---
    await Promise.all([1440, 375].map(async width => { const c = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' }), p = await c.newPage(); await p.goto(base + '/', { waitUntil: 'networkidle' }); await axe(p, 'home ' + width); await p.locator(width === 375 ? '.tm' : '.tm').evaluate(b => b.click()); await axe(p, 'menu ' + width); await c.close(); }));
    console.log('PASS: works, career, ' + tools.length + ' tools, code, maps, bootcamp viewer, books, notes, arcade, keyboard, axe.');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });

// Home behaviour: the dots and their stages, menu jumps, old anchors, still images, reduced motion, no-JS and widths.
const fs = require('node:fs'), path = require('node:path');
const { assert, base, launch, watch, noOverflow, loadImages, clipped, each } = require('./helpers.cjs');
const nav = JSON.parse(fs.readFileSync(path.join(__dirname, '../_data/nav.json'), 'utf8')), land = JSON.parse(fs.readFileSync(path.join(__dirname, '../assets/data/territorio.json'), 'utf8'));
const open = async (browser, options = {}, prepare) => { const c = await browser.newContext({ viewport: { width: 1440, height: 900 }, ...options }), p = await c.newPage(), problems = watch(p); if (prepare) await prepare(p); await p.goto(base + '/', { waitUntil: 'networkidle' }); return { c, p, problems }; };
const stage = (p, i) => p.evaluate(i => { const s = document.querySelector(`[data-s="${i}"]`); scrollTo(0, s.getBoundingClientRect().top + scrollY + (i && i < 6 ? innerHeight * .3 : 0)); }, i);

(async () => {
  const browser = await launch();
  try {
    await Promise.all([
      // --- the data says what the page says ---
      (async () => {
        const people = land.c.reduce((n, c) => n + c.p, 0); assert.equal(land.c.length, 34); assert.equal((people / 1e6).toFixed(1), '6.3', '6,3 million people'); assert(Math.abs(land.n * 500 - people) < 500 * 34, 'one dot is 500 people');
        const { c, p, problems } = await open(browser);
        for (const i of [0, 1, 2, 3, 4, 5]) {
          await stage(p, i); await p.waitForFunction(i => document.documentElement.dataset.g === '' + i, i);
          if (i === 2) { await p.waitForFunction(() => document.querySelectorAll('#ov .bar.on').length === 34); assert.deepEqual(await p.locator('#ov .bar').allTextContents(), land.c.map(c => c.n)); }
          if (i === 4) { await p.waitForFunction(() => document.querySelectorAll('#ov .mk.on').length === 2); for (const [k, n] of ['San Bernardo', 'La Granja'].entries()) { const d = land.c.find(c => c.n === n); assert.equal(await p.locator('#ov .mk').nth(k).textContent(), `${n}: ${d.f} ferias${Math.round(d.p / 1000)} mil personas`); } }
          await p.waitForTimeout(900); const shot = await p.screenshot({ clip: { x: 640, y: 40, width: 780, height: 820 } }); assert(shot.length > 60000, 'dots drawn in stage ' + i + ': ' + shot.length);
        }
        await p.evaluate(() => document.querySelector('#herramientas').scrollIntoView()); await p.waitForFunction(() => document.querySelector('#cv').style.visibility === 'hidden'); // nothing is drawn under solid blocks
        await stage(p, 6); await p.waitForFunction(() => document.documentElement.dataset.g === '6' && document.querySelector('#cv').style.visibility === '');
        assert.deepEqual(problems, []); await c.close();
      })(),

      // --- menu: from a fresh page every section lands at the top ---
      each([[1440, 900], [390, 844]].flatMap(size => nav.home.map(item => [size, item])), 4, async ([[width, height], [name, hash]]) => {
        const { c, p } = await open(browser, { viewport: { width, height } });
        await p.evaluate(() => scrollTo(0, 900)); await p.locator('.mb.on').click(); await p.locator('.mn[open]').waitFor(); await p.locator('.mn a', { hasText: name }).click();
        await p.waitForTimeout(700); const top = await p.locator(hash).evaluate(e => e.getBoundingClientRect().top); assert(Math.abs(top) < 60, `${name} at ${width}: ${top}`);
        assert.equal(await p.locator('.mn[open]').count(), 0, 'menu closes'); await c.close();
      }),

      // --- anchors of the former home ---
      each([['bio', '/sobre-mi/'], ['tech', '/sobre-mi/#tech'], ['proyectos', '/trabajo/'], ['cursos', '/cursos/'], ['conmapas', '/conmapas/'], ['contacto', '/contacto/'], ['storytelling-11s', '/trabajo/once-de-septiembre/']], 2, async ([hash, target]) => {
        const p = await browser.newPage(); await p.goto(base + '/#' + hash); await p.waitForURL(base + target); await p.close();
      }),
      (async () => { const { c, p } = await open(browser); assert.equal(await p.locator('#experiencia').count(), 1); await p.evaluate(() => { location.hash = 'constructor'; }); await p.waitForTimeout(200); assert.equal(new URL(p.url()).pathname, '/', 'unknown anchors stay'); await p.evaluate(() => { location.hash = 'cursos'; }); await p.waitForURL(base + '/cursos/'); await c.close(); })(),

      // --- still images: no WebGL, no data, no JavaScript ---
      ...[['no WebGL', p => p.addInitScript(() => { const get = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return t === 'webgl2' ? null : get.call(this, t, ...a); }; })], ['no data', p => p.route('**/territorio.json', r => r.abort())]].map(async ([label, prepare]) => {
        const { c, p } = await open(browser, {}, prepare); await p.locator('html.still').waitFor({ state: 'attached' }); assert.equal(await p.locator('img.still').count(), 7, label); assert.deepEqual(await loadImages(p), []); assert(await p.locator('img.still').first().isVisible() && !await p.locator('#cv').isVisible(), label);
        await p.locator('.ps button').nth(3).click(); assert.equal(await p.locator('#tc b').innerText(), 'DuckDB', label + ': tools still work'); await c.close();
      }),
      (async () => {
        const { c, p } = await open(browser, { javaScriptEnabled: false }); assert.equal(await p.locator('img.still').count(), 7);
        for (const s of ['h1', '#obra', '#experiencia', '#herramientas', '#codigo', '#mapas', '#bootcamp', '#libros', '#notas', '#hola']) assert(await p.locator(s).isVisible(), s + ' without JS');
        assert(!await p.locator('.mb').isVisible() && await p.locator('.top nav').isVisible(), 'plain navigation'); await p.locator('#mapas .fin a').last().click(); assert.equal(new URL(p.url()).pathname, '/conmapas/'); await c.close();
      })(),

      // --- reduced motion: same content, native sideways scroll ---
      (async () => {
        const { c, p, problems } = await open(browser, { reducedMotion: 'reduce' }); await stage(p, 3); await p.waitForFunction(() => document.documentElement.dataset.g === '3');
        const strip = p.locator('#mapas ol'); assert(await strip.evaluate(o => o.scrollWidth > o.clientWidth && getComputedStyle(o).overflowX === 'auto' && getComputedStyle(o).transform === 'none'));
        assert(await p.locator('.s>h2,.ln,.bk a').evaluateAll(a => a.every(e => getComputedStyle(e).opacity === '1')), 'nothing waits to appear'); const first = await p.locator('#tc b').innerText(); await p.locator('#herramientas').scrollIntoViewIfNeeded(); await p.waitForTimeout(2600); assert.equal(await p.locator('#tc b').innerText(), first, 'tools do not rotate'); assert.deepEqual(problems, []); await c.close();
      })(),
      // --- phone: names of the bars inside the screen, and no text left over the dots ---
      (async () => {
        const { c, p } = await open(browser, { viewport: { width: 390, height: 780 } }); await stage(p, 2); await p.waitForFunction(() => document.querySelectorAll('#ov .bar.on').length > 3);
        const names = await p.locator('#ov .bar').evaluateAll(a => a.map(e => { const r = e.getBoundingClientRect(); return [e.textContent, r.left, r.right]; }));
        assert(names.every(([, l, r]) => l >= 0 && r <= 390), 'bar names in sight ' + JSON.stringify(names)); assert.equal(names[0][0], land.c[0].n);
        await p.evaluate(() => { const s = document.querySelector('[data-s="2"]'); scrollTo(0, s.offsetTop + s.offsetHeight - innerHeight * .6); });
        await p.waitForFunction(() => +getComputedStyle(document.querySelector('[data-s="2"]>div')).opacity < .1); await c.close();
      })(),

      // --- the portrait stays below the navigation on short screens ---
      (async () => {
        const { c, p } = await open(browser, { viewport: { width: 1366, height: 650 }, reducedMotion: 'reduce' }), box = await p.locator('.top nav').boundingBox();
        await p.addStyleTag({ content: '.top{visibility:hidden}' }); await p.waitForTimeout(400); const shot = (await p.screenshot({ clip: box })).toString('base64');
        const dots = await p.evaluate(async src => {
          const i = new Image(); i.src = 'data:image/png;base64,' + src; await i.decode(); const k = Object.assign(document.createElement('canvas'), { width: i.width, height: i.height }), g = k.getContext('2d'); g.drawImage(i, 0, 0);
          const d = g.getImageData(0, 0, i.width, i.height).data; let n = 0; for (let j = 0; j < d.length; j += 4) if (Math.abs(d[j] - d[0]) + Math.abs(d[j + 1] - d[1]) + Math.abs(d[j + 2] - d[2]) > 30) n++; return n;
        }, shot);
        assert.equal(dots, 0, 'dots under the navigation'); await c.close();
      })(),

      // --- the strip reaches its last map ---
      (async () => { const { c, p } = await open(browser); await p.evaluate(() => { const h = document.querySelector('#mapas'); scrollTo(0, h.offsetTop + h.offsetHeight - innerHeight); }); await p.waitForTimeout(500); const r = await p.locator('#mapas .fin').boundingBox(); assert(r.x >= 0 && r.x + r.width <= 1441, 'end of the strip in sight'); await c.close(); })(),

      // --- widths, phones lying down included ---
      each([[320, 700], [375, 800], [650, 900], [801, 900], [1021, 800], [1440, 900], [1920, 1080], [844, 390], [667, 375], [932, 430]], 3, async ([width, height]) => {
        const { c, p } = await open(browser, { viewport: { width, height } }), at = width + 'x' + height; await noOverflow(p, 'home ' + at); assert.deepEqual(await clipped(p), [], 'clipped text at ' + at);
        const h1 = await p.locator('h1').boundingBox(), line = await p.locator('h1+p').boundingBox(), top = await p.locator('.me').boundingBox(); assert(h1.y >= top.y + top.height - 6 && line.y + line.height <= height + 1 && h1.x + h1.width <= width + 1, 'greeting in sight at ' + at + ' ' + JSON.stringify([h1, line]));
        const cards = await p.locator('.card').evaluateAll(a => a.map(c => [c.querySelector('nav').getBoundingClientRect().bottom - c.getBoundingClientRect().top, c.offsetHeight])); assert(cards.every(([nav, h]) => nav <= h + 1), 'buttons inside their card at ' + at); if (width > 800 && height > 600) assert(cards.every(([, h]) => h <= height + 1), 'cards fit the screen at ' + at + ' ' + cards.map(c => c[1]));
        // scrolling like a reader, every card shows its text and buttons before the next one covers it
        const hidden = await p.evaluate(async () => {
          const works = document.querySelector('#obra'), cards = [...document.querySelectorAll('.card')], seen = new Set(), frame = () => new Promise(requestAnimationFrame), end = works.offsetTop + works.offsetHeight;
          const shows = a => { const r = a.getBoundingClientRect(); return a.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)); };
          for (let y = works.offsetTop - innerHeight; y < end; y += innerHeight / 10) { scrollTo({ top: y, behavior: 'instant' }); await frame(); cards.forEach((c, i) => { if ([...c.querySelectorAll('nav a')].every(shows)) seen.add(i); }); }
          return cards.map((c, i) => i).filter(i => !seen.has(i));
        });
        assert.deepEqual(hidden, [], 'cards whose buttons are never seen at ' + at); await c.close();
      })
    ]);
    console.log('PASS: seven stages, 16 menu jumps, old anchors, still images, no-JS, reduced motion, strip of maps, ten screens.');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });

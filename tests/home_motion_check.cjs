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
        const { c, p, problems } = await open(browser, { viewport: { width: 1440, height: 1000 } });
        // each stage must look like its own still image, taken at this size, and not like another one
        const likeness = (shot, stills) => p.evaluate(async ([shot, stills]) => {
          const grid = async src => { const i = new Image(); i.src = src; await i.decode(); const k = Object.assign(document.createElement('canvas'), { width: 40, height: 40 }), g = k.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(i, 0, 0, 40, 40); return g.getImageData(0, 0, 40, 40).data; };
          const a = await grid(shot), out = []; for (const s of stills) { const b = await grid(s); let d = 0; for (let j = 0; j < a.length; j++) d += Math.abs(a[j] - b[j]); out.push(d / (a.length * .75)); } return out;
        }, [shot, stills]);
        const stills = [0, 1, 2, 3, 4, 5].map(i => base + `/assets/images/home/etapa-${i}.webp`), side = 1440 * .56;
        for (const i of [0, 1, 2, 3, 4, 5]) {
          await stage(p, i); await p.waitForFunction(i => document.documentElement.dataset.g === '' + i, i);
          if (i === 2) { await p.waitForFunction(() => document.querySelectorAll('#ov .bar.on').length === 34); assert.deepEqual(await p.locator('#ov .bar').allTextContents(), land.c.map(c => c.n)); }
          if (i === 4) { await p.waitForFunction(() => document.querySelectorAll('#ov .mk.on').length === 2); for (const [k, n] of ['San Bernardo', 'La Granja'].entries()) { const d = land.c.find(c => c.n === n); assert.equal(await p.locator('#ov .mk').nth(k).textContent(), `${n}: ${d.f} ferias${Math.round(d.p / 1000)} mil personas`); } }
          await p.waitForTimeout(1500); const extra = i === 2 ? 20 : 0, shot = await p.screenshot({ clip: { x: 1440 - side - 21.6 - extra, y: i ? (1000 - side) / 2 : 1000 - side, width: side + extra, height: side } });
          const far = await likeness('data:image/png;base64,' + shot.toString('base64'), stills); assert(far[i] === Math.min(...far) && far[i] < 6, `stage ${i} looks like its drawing: ` + far.map(f => f.toFixed(1)));
          if (i === 4) assert(await p.evaluate(names => names.every((n, k) => { const m = document.querySelectorAll('#ov .mk')[k].getBoundingClientRect(), r = document.querySelectorAll('#ov path')[n].getBoundingClientRect(), x = m.left + m.width / 2; return x > r.left && x < r.right && m.bottom > r.top && m.bottom < r.bottom; }), ['San Bernardo', 'La Granja'].map(n => land.c.findIndex(c => c.n === n))), 'labels point at their commune');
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
      each([['bio', '/sobre-mi/'], ['tech', '/sobre-mi/#tech'], ['terminal', '/sobre-mi/#terminal'], ['proyectos', '/trabajo/'], ['cursos', '/cursos/'], ['conmapas', '/conmapas/'], ['contacto', '/contacto/'], ['storytelling-11s', '/trabajo/once-de-septiembre/']], 2, async ([hash, target]) => {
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
      // --- small screens: the 34 communes are named, legible, inside the screen and clear of each other, the text and the menu ---
      ...[[390, 844], [390, 664], [360, 640], [375, 553], [320, 568], [844, 390], [667, 375]].map(async ([width, height]) => {
        const { c, p } = await open(browser, { viewport: { width, height } }); await stage(p, 2); await p.waitForFunction(n => document.querySelectorAll('#ov .bar.on').length === n, land.c.length);
        const got = await p.evaluate(() => {
          const box = e => { const r = e.getBoundingClientRect(); return [r.left + parseFloat(getComputedStyle(e).paddingLeft), r.top, r.right - parseFloat(getComputedStyle(e).paddingRight), r.bottom]; }, hit = (a, b) => a[0] < b[2] - .5 && b[0] < a[2] - .5 && a[1] < b[3] - .5 && b[1] < a[3] - .5;
          const bars = [...document.querySelectorAll('#ov .bar')], b = bars.map(box), rest = [...document.querySelector('[data-s="2"]>div').children, ...[...document.querySelectorAll('header button')].filter(e => e.offsetHeight)].map(e => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; });
          return { names: bars.map(e => e.textContent), size: Math.min(...bars.map(e => parseFloat(getComputedStyle(e).fontSize))), out: b.filter(r => r[0] < 0 || r[1] < 0 || r[2] > innerWidth || r[3] > innerHeight).length, over: b.filter((r, i) => b.some((q, k) => k > i && hit(r, q)) || rest.some(q => hit(r, q))).length, rest: rest.length };
        });
        assert.deepEqual(got.names, land.c.map(c => c.n), 'every commune at ' + width + 'x' + height); assert(got.size >= 9 && !got.out && !got.over && got.rest === 4, width + 'x' + height + ' ' + JSON.stringify({ ...got, names: 0 })); await c.close();
      }),

      // --- phone: no text left over the dots ---
      (async () => {
        const { c, p } = await open(browser, { viewport: { width: 390, height: 780 } }); await stage(p, 2); await p.waitForFunction(() => document.querySelectorAll('#ov .bar.on').length > 3);
        await p.evaluate(() => { const s = document.querySelector('[data-s="2"]'); scrollTo(0, s.offsetTop + s.offsetHeight - innerHeight * .6); });
        await p.waitForFunction(() => +getComputedStyle(document.querySelector('[data-s="2"]>div')).opacity < .1); await c.close();
      })(),

      // --- phone: at rest and while leaving, no readable text of a stage sits on the drawing ---
      ...[[390, 844], [360, 640], [375, 553]].map(async ([width, height]) => {
        const { c, p } = await open(browser, { viewport: { width, height } });
        await p.waitForSelector('#ov svg', { state: 'attached' }); const over = await p.evaluate(async () => {
          const out = [], frame = () => new Promise(requestAnimationFrame), st = [...document.querySelectorAll('.st')];
          for (const s of st) for (let y = s.offsetTop; y < s.offsetTop + s.offsetHeight && y <= document.documentElement.scrollHeight - innerHeight; y += innerHeight / 12) {
            scrollTo({ top: y, behavior: 'instant' }); await frame(); await frame();
            const d = s.firstElementChild, map = document.querySelector('#ov svg').getBoundingClientRect(), text = d.firstElementChild.getBoundingClientRect().top;
            if (+getComputedStyle(d).opacity > .55 && text < map.bottom - innerHeight * .07) out.push([s.dataset.s, Math.round(y - s.offsetTop), Math.round(text), Math.round(map.bottom)]);
          }
          return out;
        });
        assert.deepEqual(over, [], 'text over the drawing at ' + width + 'x' + height); await c.close();
      }),
      // --- turning the phone keeps the reader in the same part ---
      (async () => {
        const { c, p } = await open(browser, { viewport: { width: 390, height: 844 } }), here = () => p.evaluate(() => { const e = [...document.querySelectorAll('main>section,main>#obra')].find(e => e.getBoundingClientRect().bottom > 1); return e.id || e.dataset.s; });
        for (const s of ['[data-s="4"]', '#codigo']) { await p.evaluate(s => { const e = document.querySelector(s); scrollTo({ top: e.offsetTop + e.offsetHeight * .3, behavior: 'instant' }); }, s); await p.waitForTimeout(300); const was = await here(); await p.setViewportSize({ width: 844, height: 390 }); await p.waitForTimeout(700); assert.equal(await here(), was, 'lying down'); await p.setViewportSize({ width: 390, height: 844 }); await p.waitForTimeout(700); assert.equal(await here(), was, 'upright again'); }
        await c.close();
      })(),
      // --- without GSAP the dots and the maps still work ---
      (async () => {
        const { c, p } = await open(browser, {}, p => p.route('**/gsap.min.js', r => r.abort())); await stage(p, 3); await p.waitForFunction(() => document.documentElement.dataset.g === '3');
        assert(await p.locator('#mapas ol').evaluate(o => o.scrollWidth > o.clientWidth && getComputedStyle(o).overflowX === 'auto') && await p.locator('#mapas').evaluate(e => e.offsetHeight <= innerHeight * 1.05), 'maps scroll by hand'); await c.close();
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
        // scrolling like a reader, the text and buttons of every card stay whole for a good while before the next one covers them
        const whole = await p.evaluate(async () => {
          const works = document.querySelector('#obra'), cards = [...document.querySelectorAll('.card')], seen = cards.map(() => 0), frame = () => new Promise(requestAnimationFrame), end = works.offsetTop + works.offsetHeight, jump = innerHeight / 20;
          const free = (c, e) => { const r = e.getBoundingClientRect(); return [[r.left + 2, r.top + 2], [r.right - 2, r.bottom - 2]].every(([x, y]) => { const h = document.elementFromPoint(x, y); return h && c.contains(h); }); };
          for (let y = works.offsetTop - innerHeight; y < end; y += jump) { scrollTo({ top: y, behavior: 'instant' }); await frame(); cards.forEach((c, i) => { if (free(c, c.querySelector('.d'))) seen[i] += 1; }); }
          return seen.map(n => n / 20);
        });
        assert(whole.every(n => n >= .5), 'screens of scroll with the text of each card whole at ' + at + ': ' + whole); await c.close();
      })
    ]);
    console.log('PASS: seven stages, 16 menu jumps, old anchors, still images, no-JS, reduced motion, strip of maps, ten screens.');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });

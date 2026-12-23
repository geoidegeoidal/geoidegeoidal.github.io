// Every page behind the home: profile, work, projects, maps, courses, contact, blog, articles, privacy, 404 and the old addresses.
const fs = require('node:fs'), path = require('node:path');
const { assert, base, launch, watch, noOverflow, loadImages, clipped, each, axe } = require('./helpers.cjs');
const data = f => JSON.parse(fs.readFileSync(path.join(__dirname, '../_data', f), 'utf8'));
const projects = data('projects.json'), conmapas = data('conmapas.json'), books = data('books.json'), pages = data('nav.json').pages, tools = data('technologies.json'), jobs = data('trajectory.json'), maps = conmapas.maps;
const posts = fs.readdirSync(path.join(__dirname, '../_posts')).filter(f => f.endsWith('.md'));
const FERIA = '/conmapas/gis/2026/09/22/la-feria-queda-a-quince-minutos.html', TUTORIAL = '/python/gis/2025/01/02/mi-primer-analisis.html', LUZ = '/bitacora/luz-rm-cortes-energia-territorio/';
const articles = [FERIA, TUTORIAL, LUZ];
const sectionOf = r => articles.includes(r) ? pages.find(p => p.id === 'bitacora') : pages.find(p => r.startsWith(p.url)) || pages.find(p => p.id === 'jorge');
const routes = ['/trabajo/', '/conmapas/', '/cursos/', '/contacto/', '/bitacora/', '/sobre-mi/', '/privacidad.html', '/404.html', ...articles, ...projects.map(p => p.url), ...maps.map(m => m.url)];
const rgb = h => 'rgb(' + [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)).join(', ') + ')';
const squash = s => s.replace(/\s+/g, ' ').trim();

(async () => {
  const browser = await launch();
  try {
    assert.equal(articles.length, posts.length, 'every article is covered here');
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });

    // --- structure, colour, images, links and accessibility on every page ---
    await each(routes, 4, async route => {
      const page = await context.newPage(), problems = watch(page), res = await page.goto(base + route, { waitUntil: 'load' }), section = sectionOf(route);
      assert.equal(res.status(), 200, route);
      assert.equal(await page.locator('h1').count(), 1, route + ' h1');
      assert.deepEqual(await page.locator('.top nav a').evaluateAll(a => a.map(l => [l.innerText, new URL(l.href).pathname])), pages.map(p => [p.name, p.url]), route + ' navigation');
      assert.deepEqual(await page.locator('.top nav [aria-current]').evaluateAll(a => a.map(t => [t.innerText, t.getAttribute('aria-current')])), [[section.name, route === section.url ? 'page' : 'true']], route + ' open section');
      assert.equal(await page.locator('.skip').getAttribute('href'), '#contenido');
      assert.deepEqual(await loadImages(page), [], route + ' images');
      // calm pages: one heading in the colour of its section, cream everywhere else, and one column of text
      const paint = await page.evaluate(() => ({ main: getComputedStyle(document.body).backgroundColor, head: [...document.querySelectorAll('.hd')].map(e => getComputedStyle(e).backgroundColor), rest: [...document.querySelectorAll('main > section:not(.hd), main > article, main > .s:not(.hd)')].map(e => getComputedStyle(e).backgroundColor) }));
      assert.equal(paint.main, 'rgb(251, 246, 233)', route + ' cream background');
      assert(paint.head.length === 1 && paint.head[0] === rgb(section.color), route + ' heading in the section colour');
      assert(paint.rest.every(c => c === paint.main), route + ' sections without a colour of their own');
      const beside = await page.evaluate(() => { const p = [...document.querySelectorAll('main p')].filter(e => e.innerText.length > 40).map(e => [e.getBoundingClientRect(), e.innerText.slice(0, 40)]); return p.flatMap(([a, t], i) => p.slice(i + 1).filter(([b]) => Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 4).map(([, u]) => t + ' | ' + u)); });
      assert.deepEqual(beside, [], route + ' no paragraphs side by side');
      assert(await page.locator('a[target="_blank"]').evaluateAll(a => a.every(l => /noopener/.test(l.rel))), route + ' external links');
      assert.equal(await page.locator('.foot a[href$="/privacidad.html"]').count(), 1, route + ' privacy link');
      assert.deepEqual(await page.evaluate(() => [document.cookie, localStorage.length, sessionStorage.length]), ['', 0, 0], route + ' stores nothing');
      const og = await page.locator('meta[property="og:image"]').getAttribute('content');
      assert.equal((await page.request.get(base + new URL(og).pathname)).status(), 200, route + ' share image');
      await axe(page, route + ' 1440'); assert.deepEqual(problems, [], route + ' errors'); await page.close();
    });

    // --- widths, each in its own page ---
    await each([320, 375, 768, 861, 1024, 1920], 6, async width => {
      const sized = await browser.newContext({ viewport: { width, height: 900 } }), page = await sized.newPage();
      for (const route of routes) {
        await page.goto(base + route, { waitUntil: 'load' }); await noOverflow(page, route + ' ' + width);
        assert.deepEqual(await clipped(page), [], route + ' clipped text at ' + width);
        if (width === 375) await axe(page, route + ' 375');
      }
      await sized.close();
    });

    const page = await context.newPage(), text = async s => squash(await page.locator(s).innerText()), hrefs = s => page.locator(s).evaluateAll(a => a.map(l => l.href));

    // --- work: five needs, every project reachable, nothing lost on its page ---
    await page.goto(base + '/trabajo/');
    assert.equal(await page.locator('.need').count(), 5);
    assert(await page.locator('.hd .rp a').evaluateAll(a => a.length === 5 && a.every(l => document.querySelector(l.hash))), 'needs lead to their section');
    const work = await hrefs('main a'); for (const p of projects) assert(work.includes(base + p.url), 'work links to ' + p.id);
    for (const u of ['https://iema.mma.gob.cl/', 'https://ide.mma.gob.cl/', 'https://github.com/geoidegeoidal/marraquetometro', 'https://github.com/geoidegeoidal/HoloSynth', 'https://github.com/geoidegeoidal/mr_robot']) assert(work.includes(u), u);
    for (const p of projects) {
      await page.goto(base + p.url); const t = await text('main'), links = await hrefs('main a');
      for (const k of ['short', 'summary', 'detail', 'problem', 'contribution', 'note', 'status']) assert(t.includes(squash(p[k])), p.id + ' ' + k);
      if (p.captured) assert(t.includes('Captura del ' + p.captured), p.id + ' capture date');
      for (const s of p.stack.split(' · ')) assert(t.includes(s), p.id + ' stack ' + s);
      for (const u of [p.repo, p.demo, p.article && base + p.article].filter(Boolean)) assert(links.includes(u), p.id + ' ' + u);
    }

    // --- maps ---
    await page.goto(base + '/conmapas/'); assert.equal(await page.locator('h1').innerText(), conmapas.followers + ' personas siguen mis mapas');
    const wall = await hrefs('.mp a'); for (const m of maps) assert(wall.includes(base + m.url), 'wall links to ' + m.id);
    for (const m of maps) {
      await page.goto(base + m.url); const t = await text('main'), links = await hrefs('main a');
      for (const k of ['title', 'text', 'note', 'method', 'source', 'date', 'likes']) if (m[k]) assert(t.includes(squash(m[k])), m.id + ' ' + k);
      for (const u of [m.link, base + m.full, m.article && base + m.article].filter(Boolean)) assert(links.includes(u), m.id + ' ' + u);
      assert(t.includes('Cartografía: ' + m.credit + '.'), m.id + ' credit as signed on the plate');
      assert.equal((await page.request.get(base + m.full)).status(), 200, m.id + ' full size');
    }
    // previous and next walk through the whole collection
    for (const [list, start] of [[projects, projects[0].url], [maps, maps[0].url]]) {
      const seen = new Set(); let at = start; while (!seen.has(at)) { seen.add(at); await page.goto(base + at); at = await page.locator('.next a').nth(1).evaluate(a => new URL(a.href).pathname); }
      assert.equal(seen.size, list.length, 'next covers every page');
    }

    // --- courses and books ---
    await page.goto(base + '/cursos/');
    assert.deepEqual(await page.locator('.fg dd').allInnerTexts(), ['+120', '6', '10+', '4,9'], 'course figures');
    assert(await page.locator('.fg dd').evaluateAll(a => a.every(d => parseFloat(getComputedStyle(d).fontSize) > 70 && d.getBoundingClientRect().bottom <= d.previousElementSibling.getBoundingClientRect().top + 1)), 'figures are large and sit above their label');
    assert.equal(await page.locator('#recetario article').count(), books.volumes.length);
    assert.equal(books.volumes.reduce((n, b) => n + b.recipes, 0), books.recipes, 'recipes add up');
    const shop = await text('#recetario'), buy = await hrefs('#recetario a');
    for (const b of books.volumes) { assert(shop.includes(b.title) && shop.includes(b.recipes + ' recetas, ' + b.pages + ' páginas')); assert(buy.includes(b.sample)); }
    for (const t of [books.price, books.price_usd, books.pack, books.pack_usd]) assert(shop.includes(t), t);
    assert.equal(buy.filter(u => u === books.url + '#comprar').length, 4, 'three volumes and the pack can be bought');
    assert((await hrefs('#bootcamp a')).includes('https://geoidegeoidal.github.io/spatial-ia-web/'));
    for (const id of ['bootcamp', 'recetario']) { await page.locator('.hd a[href="#' + id + '"]').click(); await page.waitForFunction(i => Math.abs(document.getElementById(i).getBoundingClientRect().top) < 80, id); await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' })); }

    // --- profile: the owner's full copy ---
    await page.goto(base + '/sobre-mi/'); const about = await text('main');
    for (const j of jobs) for (const k of ['org', 'role', 'summary', 'when']) assert(about.includes(squash(j[k])), 'trajectory: ' + j[k]);
    for (const t of tools.flatMap(g => g.tools)) assert(about.includes(t.name) && about.includes(t.level + '. ' + t.use), 'tool: ' + t.name);
    assert.equal(await page.locator('.tl li').count(), tools.flatMap(g => g.tools).length);
    for (const t of ['más de 8 años', 'acceso a locales de votación', 'En ConMapas exploro otra parte de la geografía', 'Si tú tampoco ves las cosas como todo el mundo', 'M. A. Peña', 'no una certificación']) assert(about.includes(t), 'owner copy: ' + t);
    assert.equal(await page.locator('blockquote').innerText(), '…con una modestia servicial a contar la tierra que les sostiene…'); assert.match(await page.locator('figcaption').innerText(), /Gabriela Mistral.*27 de abril de 1941/);
    assert((await hrefs('main a')).includes('https://doi.org/10.4995/raet.2017.7931')); for (const id of ['bio', 'experiencia', 'tech', 'terminal']) assert.equal(await page.locator('#' + id).count(), 1, '#' + id);

    // --- menu on a phone, and icons ---
    const phone = await browser.newContext({ viewport: { width: 390, height: 844 } }), ph = await phone.newPage(); await ph.goto(base + '/trabajo/'); await ph.locator('.tm').click(); assert.equal(await ph.locator('.mn a:visible').count(), pages.length + 1); await ph.keyboard.press('Escape'); assert.equal(await ph.locator('.mn[open]').count(), 0); await ph.locator('.tm').click(); await ph.locator('.mn a', { hasText: 'Cursos' }).click(); await ph.waitForURL(base + '/cursos/'); await phone.close();
    for (const [r, kind] of [['/', 'home'], ['/trabajo/', 'page'], ['/terminal.html', 'terminal']]) { await page.goto(base + r); const icons = await hrefs('head link[rel*=icon]'); assert.equal(icons.length, 3, kind + ' icons'); for (const i of icons) assert.equal((await page.request.get(i)).status(), 200, i); }
    await page.goto(base + '/cursos/');

    // --- contact form: success and failure against a stubbed endpoint ---
    await page.goto(base + '/contacto/');
    const form = page.locator('#contact-form'); assert.equal(await form.getAttribute('action'), 'https://formspree.io/f/meoykkbn'); assert.equal(await form.getAttribute('method'), 'post');
    let status = 200, sent = '';
    await page.route('https://formspree.io/**', r => { sent = r.request().postData(); return r.fulfill({ status, contentType: 'application/json', body: '{"ok":true}' }); });
    const send = async () => { await page.fill('#name', 'Prueba'); await page.fill('#email', 'prueba@example.com'); await page.fill('#message', 'Mensaje de prueba automatizada.'); await form.locator('[type=submit]').click(); };
    await send(); await page.waitForFunction(() => document.getElementById('form-status').textContent === 'Gracias. Tu mensaje se envió correctamente.');
    for (const f of ['name="name"', 'name="_replyto"', 'name="message"']) assert(sent.includes(f), 'field sent: ' + f);
    assert.equal(await page.inputValue('#name'), '', 'form reset after success');
    status = 500; await send(); await page.waitForFunction(() => document.getElementById('form-status').textContent.startsWith('No pudimos confirmar el envío'));
    assert.equal(await page.inputValue('#message'), 'Mensaje de prueba automatizada.', 'data kept after a failed send');
    assert(await form.locator('[type=submit]').isEnabled(), 'can retry'); sent = '';
    await page.fill('#email', 'sin-arroba'); await form.locator('[type=submit]').click(); assert.equal(sent, '', 'invalid data is not sent');

    // --- blog and articles ---
    await page.goto(base + '/bitacora/'); const entries = await hrefs('.po a');
    assert.equal(entries.length, posts.length + 1, 'posts plus the publication'); assert.equal(entries[0], base + LUZ, 'newest first');
    assert.equal(await page.locator('#investigacion').getAttribute('href'), 'https://doi.org/10.4995/raet.2017.7931');
    await page.goto(base + FERIA); assert.match(await text('main'), /22 de septiembre de 2026.*min de lectura/); assert((await hrefs('.art a')).includes(base + '/conmapas/ferias/'));
    await page.goto(base + LUZ); assert(await page.locator('.art .tw[tabindex="0"] table').count() >= 1, 'wide tables scroll inside the article');
    await page.goto(base + TUTORIAL); assert(await page.locator('.art pre').evaluateAll(a => a.length > 0 && a.every(p => p.tabIndex === 0)), 'code blocks are keyboard scrollable');

    // --- privacy describes what the site does ---
    await page.goto(base + '/privacidad.html'); assert.equal(await page.locator('.priv h2').count(), 9); const policy = await text('main');
    for (const t of ['Ley N° 19.628', 'Formspree', 'GitHub Pages', 'no utiliza cookies', 'tampoco guarda información en el navegador', 'acceso, rectificación, cancelación y oposición', '15 de octubre de 2027']) assert(policy.includes(t), 'privacy mentions: ' + t);
    assert(!/coordenadas|pausar el movimiento/i.test(policy), 'nothing about retired features');

    // --- old addresses, with and without JavaScript ---
    const moved = [['/maps.html', '/conmapas/'], ['/maps.html#conmapas-cotidiano', '/conmapas/#cotidiano'], ['/code.html', '/trabajo/'], ['/code.html#experimentos', '/trabajo/#experimentos'], ['/code.html#constructor', '/trabajo/'], ['/blog.html', '/bitacora/'], ['/blog.html#investigacion', '/bitacora/#investigacion'], 
      // written out on purpose: these were published, so a renamed id in _data must fail here
      ['/maps.html#conmapas-ferias', '/conmapas/ferias/'], ['/maps.html#conmapas-micheladas', '/conmapas/micheladas/'], ['/maps.html#conmapas-ipec', '/conmapas/ipec/'], ['/maps.html#memoria-territorial', '/conmapas/dictadura/'], ['/maps.html#san-cristobal', '/conmapas/san-cristobal/'], ['/code.html#storytelling-11s', '/trabajo/once-de-septiembre/'], ['/code.html#luz-rm', '/trabajo/luz-rm/'], ['/code.html#azimut', '/trabajo/azimut/'], ['/code.html#autoatlas-pro', '/trabajo/autoatlas-pro/'], ['/code.html#retc-map', '/trabajo/huella-retc/'], ['/code.html#ferias-chile', '/trabajo/ferias-chile/'], ['/code.html#geocallejero', '/trabajo/geocallejero/'], ['/code.html#censo_2024', '/trabajo/censo-2024/'], ['/code.html#humedales_version3', '/trabajo/humedales-sinader/'], ['/code.html#gbif-human-obs-dashboard', '/trabajo/biodiversidad-chile/']];
    await each(moved, 4, async ([from, to]) => { const p = await context.newPage(); await p.goto(base + from); await p.waitForURL(base + to); await p.close(); });
    const plain = await browser.newContext({ javaScriptEnabled: false }), pp = await plain.newPage();
    for (const [from, to] of [['/maps.html', '/conmapas/'], ['/code.html', '/trabajo/'], ['/blog.html', '/bitacora/']]) { await pp.goto(base + from); await pp.waitForURL(base + to); }
    for (const route of ['/trabajo/', '/cursos/', '/contacto/', maps[0].url]) { await pp.goto(base + route); assert(await pp.locator('h1').isVisible() && await pp.locator('.top nav a').first().isVisible(), route + ' without JS'); }
    await plain.close();
    const sitemap = await (await page.request.get(base + '/sitemap.xml')).text();
    for (const r of routes.filter(r => r !== '/404.html')) assert(sitemap.includes(r + '</loc>'), 'sitemap: ' + r);
    for (const r of ['/maps.html', '/code.html', '/blog.html', '/404.html']) assert(!sitemap.includes(r), 'not in the sitemap: ' + r);

    // --- 404 ---
    const missing = await page.goto(base + '/no-existe/esta-ruta/'); assert.equal(missing.status(), 404);
    assert.equal(await page.locator('h1').innerText(), 'Esta ruta no lleva a ninguna parte'); assert.equal(await page.locator('meta[name="robots"]').getAttribute('content'), 'noindex, follow');
    console.log('PASS: ' + routes.length + ' pages, seven widths, axe at 1440 and 375, project and map content, books, form, articles, privacy, ' + moved.length + ' old addresses, sitemap, 404, no-JS.');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });

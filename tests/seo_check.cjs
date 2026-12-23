const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = process.argv[2] || path.join(__dirname, '..', '_site');
for (const file of ['index.html', 'trabajo/index.html', 'conmapas/index.html', 'cursos/index.html', 'bitacora/index.html', 'contacto/index.html', 'sobre-mi/index.html', 'privacidad.html', 'trabajo/luz-rm/index.html', 'conmapas/ferias/index.html', 'python/gis/2025/01/02/mi-primer-analisis.html', 'conmapas/gis/2026/09/22/la-feria-queda-a-quince-minutos.html', 'bitacora/luz-rm-cortes-energia-territorio/index.html']) {
  const html = fs.readFileSync(path.join(root, file), 'utf8');
  const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert(match, file + ': structured data present');
  const data = JSON.parse(match[1]);
  const graph = data['@graph'];
  const ids = new Set(graph.map(node => node['@id']));
  assert.equal(graph[0].name, 'Jorge Ulloa Roa');
  assert(graph[2].name && graph[2].description, file + ': named page');
  for (const node of graph) {
    assert(new URL(node.url).protocol === 'https:');
    for (const key of ['author', 'publisher', 'isPartOf', 'mainEntity']) {
      if (node[key]) assert(ids.has(node[key]['@id']), file + ': resolvable ' + key);
    }
  }
  assert.equal(graph[2]['@type'], file === 'index.html' ? 'ProfilePage' : /\/20\d{2}\//.test(file) || /^bitacora\/.+\//.test(file) ? 'BlogPosting' : file === 'contacto/index.html' ? 'ContactPage' : file === 'sobre-mi/index.html' ? 'AboutPage' : /^(trabajo|conmapas|cursos|bitacora)\/index\.html$/.test(file) ? 'CollectionPage' : 'WebPage');
}
assert(fs.readFileSync(path.join(root, '404.html'), 'utf8').includes('content="noindex, follow"'));
console.log('PASS: JSON-LD, entity references, page types and 404 noindex.');

// Serves the built site and runs every suite against it.
// Usage (from the repository root, after `bundle exec jekyll build`): node tests/run_all.cjs
const http = require('node:http'), fs = require('node:fs'), path = require('node:path');
const { spawn } = require('node:child_process');

const root = path.resolve(__dirname, '../_site');
if (!fs.existsSync(path.join(root, 'index.html'))) { console.error('Build the site first: bundle exec jekyll build'); process.exit(1); }
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.xml': 'application/xml', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8' };

const server = http.createServer((req, res) => {
  let rel = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (rel.endsWith('/')) rel += 'index.html';
  let file = path.join(root, rel), status = 200;
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { file = path.join(root, '404.html'); status = 404; }
  res.writeHead(status, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});

const suites = [
  ['python', ['tests/check_site.py', '_site']],
  ['node', ['tests/seo_check.cjs']],
  ['node', ['tests/arcade_logic.cjs']],
  ['node', ['tests/home_check.cjs']],
  ['node', ['tests/home_motion_check.cjs']],
  ['node', ['tests/pages_check.cjs']],
  ['node', ['tests/expedition_check.cjs']],
  ['node', ['tests/terminal_polish_check.cjs']],
  ['node', ['tests/terminal_personality_check.cjs']],
  ['node', ['tests/terminal_projects_check.cjs']]
];
const only = process.argv.slice(2);

const run = (cmd, args, env) => new Promise(resolve => {
  // async on purpose: a blocking child would also block the server above
  const child = spawn(cmd, args, { cwd: path.resolve(__dirname, '..'), env });
  let out = ''; child.stdout.on('data', d => out += d); child.stderr.on('data', d => out += d);
  child.on('close', code => resolve({ ok: code === 0, out: out.trim() }));
  child.on('error', e => resolve({ ok: false, out: String(e) }));
});

server.listen(0, '127.0.0.1', async () => {
  const url = 'http://127.0.0.1:' + server.address().port, results = [];
  // the suites only read the site, so a few run at the same time
  const queue = suites.filter(([, args]) => !only.length || only.some(o => path.basename(args[0]).includes(o)));
  await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) {
    const [cmd, args] = queue.shift(), name = path.basename(args[0]);
    const t = Date.now();
    const r = await run(cmd, args, { ...process.env, TEST_SITE_URL: url });
    results.push([name, r.ok]);
    console.log((r.ok ? 'ok   ' : 'FAIL ') + name + ' (' + ((Date.now() - t) / 1000).toFixed(1) + 's)');
    if (r.out) console.log(r.out.split(/\r?\n/).slice(r.ok ? -1 : -25).map(l => '     ' + l).join('\n'));
  } }));
  server.close();
  const failed = results.filter(r => !r[1]);
  console.log('\n' + (results.length - failed.length) + '/' + results.length + ' suites passed');
  process.exit(failed.length ? 1 : 0);
});

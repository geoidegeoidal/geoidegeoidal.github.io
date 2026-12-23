// Shared helpers for the browser suites.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { default: AxeBuilder } = require('@axe-core/playwright');

const base = (process.env.TEST_SITE_URL || 'http://127.0.0.1:4000').replace(/\/$/, '');
const launch = () => chromium.launch({ headless: true, channel: process.env.BROWSER_CHANNEL || undefined });

// Collects script errors, console errors and failed same-origin requests for a page.
function watch(page) {
  const problems = [];
  page.on('pageerror', e => problems.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') problems.push('console: ' + m.text()); });
  page.on('response', r => { if (r.url().startsWith(base) && r.status() >= 400) problems.push(r.status() + ' ' + r.url()); });
  return problems;
}

const noOverflow = async (page, label) =>
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'horizontal overflow: ' + label);

// Lazy images load at once, so a full-page check never waits for scrolling.
const loadImages = page => page.evaluate(async () => {
  for (const i of document.images) i.loading = 'eager';
  await Promise.all([...document.images].map(i => i.decode().catch(() => {})));
  return [...document.images].filter(i => !(i.complete && i.naturalWidth)).map(i => i.src);
});

// Headings and labels whose text is wider than the box that shows it, measured with the site font loaded.
const clipped = page => page.evaluate(async () => (await document.fonts.ready, [...document.querySelectorAll('h1,h2,h3,b,.h,.bt,.go,.next b,.top a,.ps button')]
  .filter(e => e.offsetParent && e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display !== 'inline').map(e => e.textContent.trim().slice(0, 40))));

// Runs fn over the items with a few browser pages at a time.
async function each(items, size, fn) {
  const queue = [...items];
  await Promise.all(Array.from({ length: Math.min(size, queue.length) }, async (_, worker) => { while (queue.length) await fn(queue.shift(), worker); }));
}

async function axe(page, label) {
  const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  const brief = violations.map(v => v.id + ' (' + v.impact + '): ' + v.nodes.slice(0, 3).map(n => n.target.join(' ')).join(' | '));
  assert.deepEqual(brief, [], 'axe ' + label);
}

module.exports = { assert, base, launch, watch, noOverflow, loadImages, clipped, each, axe };

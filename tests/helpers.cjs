// Shared helpers for the atlas browser suites.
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

// Scrolls the whole document so every reveal has fired and lazy images have loaded.
async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = innerHeight * 0.6;
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) { scrollTo(0, y); await new Promise(r => setTimeout(r, 90)); }
    scrollTo(0, document.documentElement.scrollHeight); await new Promise(r => setTimeout(r, 300));
  });
}

async function axe(page, label) {
  const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  const brief = violations.map(v => v.id + ' (' + v.impact + '): ' + v.nodes.slice(0, 3).map(n => n.target.join(' ')).join(' | '));
  assert.deepEqual(brief, [], 'axe ' + label);
}

// Counts canvas pixels that differ from the page background, on a coarse grid.
const ink = (page, selector) => page.evaluate(sel => {
  const c = document.querySelector(sel), g = c.getContext('2d'), w = c.width, h = c.height;
  const d = g.getImageData(0, 0, w, h).data; let n = 0;
  for (let y = 0; y < h; y += 3) for (let x = 0; x < w; x += 3) {
    const i = (y * w + x) * 4;
    if (d[i + 3] > 20 && Math.abs(d[i] - 21) + Math.abs(d[i + 1] - 15) + Math.abs(d[i + 2] - 29) > 40) n++;
  }
  return n;
}, selector);

module.exports = { assert, base, launch, watch, noOverflow, scrollThrough, axe, ink };

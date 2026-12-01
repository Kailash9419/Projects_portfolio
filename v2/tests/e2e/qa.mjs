// Visual QA for the three pages: viewport + full-page shots at desktop and mobile,
// reduced motion and JS-disabled variants, plus console / request errors.
// Usage: node tests/e2e/qa.mjs [baseUrl] [outDir]
import { chromium } from 'playwright-core';
import { existsSync, mkdirSync } from 'node:fs';
const base = process.argv[2] ?? 'http://localhost:4321';
const out = process.argv[3] ?? '../qa-shots/v3';
mkdirSync(out, { recursive: true });
const exe = [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome'].filter(Boolean).find((p) => existsSync(p));
const browser = await chromium.launch({ executablePath: exe });
const errors = [];
const pages = [['home', '/'], ['work', '/work/'], ['contact', '/contact/']];
const setups = [
  ['d', { viewport: { width: 1440, height: 900 } }],
  ['w', { viewport: { width: 1920, height: 1000 } }],
  ['m', { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }],
  ['r', { viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' }],
  ['n', { viewport: { width: 1440, height: 900 }, javaScriptEnabled: false }],
];
for (const [tag, opts] of setups) {
  const ctx = await browser.newContext(opts);
  const p = await ctx.newPage();
  p.on('console', (m) => m.type() === 'error' && errors.push(`${tag}: ${m.text()}`));
  p.on('pageerror', (e) => errors.push(`${tag}: ${e.message}`));
  p.on('response', (r) => r.status() >= 400 && !r.url().includes('favicon.ico') && errors.push(`${tag}: ${r.status()} ${r.url()}`));
  for (const [name, path] of pages) {
    if ((tag === 'w' || tag === 'n' || tag === 'r') && name !== 'home') continue;
    await p.goto(base + path, { waitUntil: 'load' });
    await p.waitForTimeout(1800);
    await p.screenshot({ path: `${out}/${tag}-${name}.png` });
    if (tag === 'd' || tag === 'm') {
      // Scroll through so lazy images load and scroll-driven reveals finish, then capture the full page.
      await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } scrollTo(0, document.body.scrollHeight); });
      await p.waitForTimeout(800);
      await p.screenshot({ path: `${out}/${tag}-${name}-full.png`, fullPage: true });
    }
  }
  await ctx.close();
}
console.log(errors.length ? 'ERRORS:\n' + errors.join('\n') : 'No console errors or failed requests.');
await browser.close();

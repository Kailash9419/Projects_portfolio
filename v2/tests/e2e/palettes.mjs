// Captures each colour palette (hero, speed strip, work section, mobile hero) and writes a
// comparison page: <outDir>/index.html. Usage: node tests/e2e/palettes.mjs [baseUrl] [outDir]
import { chromium } from 'playwright-core';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
const base = process.argv[2] ?? 'http://localhost:4322';
const out = process.argv[3] ?? '../qa-shots/palettes';
mkdirSync(out, { recursive: true });
const exe = [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome'].filter(Boolean).find((p) => existsSync(p));
// Palette ids are read from the built CSS, so this script never drifts from tokens.css.
const b = await chromium.launch({ executablePath: exe });
const probe = await b.newPage();
await probe.goto(base + '/', { waitUntil: 'load' });
const ids = await probe.evaluate(() => {
  const s = [...document.styleSheets].flatMap((x) => { try { return [...x.cssRules]; } catch { return []; } });
  return [...new Set(s.map((r) => r.selectorText?.match(/data-palette='?"?(\w+)/)?.[1]).filter(Boolean))];
});
await probe.close();

const shots = [];
for (const id of ids) {
  const d = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await d.goto(`${base}/?palette=${id}`, { waitUntil: 'load' });
  await d.waitForTimeout(1800);
  await d.screenshot({ path: `${out}/${id}-hero.png` });
  const strip = d.locator('.scores');
  await strip.scrollIntoViewIfNeeded();
  await d.evaluate(() => scrollBy(0, 200));
  await d.waitForTimeout(900);
  await strip.screenshot({ path: `${out}/${id}-speed.png` });
  await d.evaluate(() => { const el = document.querySelector('#steps-title'); scrollTo(0, el.getBoundingClientRect().top + scrollY - 100); });
  await d.waitForTimeout(700);
  await d.screenshot({ path: `${out}/${id}-steps.png` });
  const m = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await m.goto(`${base}/?palette=${id}`, { waitUntil: 'load' });
  await m.waitForTimeout(1800);
  await m.screenshot({ path: `${out}/${id}-mobile.png` });
  const vars = await d.evaluate(() => { const cs = getComputedStyle(document.documentElement); return ['--base', '--ink', '--accent'].map((v) => cs.getPropertyValue(v).trim()); });
  shots.push({ id, vars });
  await d.close();
  await m.close();
}
await b.close();

const names = { pine: 'Pine & Tangerine', navy: 'Navy & Lime', plum: 'Plum & Saffron', teal: 'Teal & Coral', graphite: 'Graphite & Sunflower' };
const moods = { pine: 'Warm, local, trustworthy', navy: 'Techy, fresh, confident', plum: 'Festive, premium, Indian warmth', teal: 'Calm, friendly, approachable', graphite: 'Bold, modern, high contrast' };
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>DevLabs — palette options</title>
<style>
body{margin:0;font:15px/1.5 system-ui,sans-serif;background:#e9e7e2;color:#1b1b1b}
header{padding:28px 32px 8px}h1{margin:0 0 4px;font-size:26px}header p{margin:0;color:#555;max-width:70ch}
section{margin:24px 32px 40px;padding:20px;background:#fff;border-radius:16px;box-shadow:0 10px 30px -20px #0004}
.top{display:flex;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:14px}
.top h2{margin:0;font-size:20px}.mood{color:#666}.sw{display:flex;gap:6px}.sw span{display:inline-flex;align-items:center;gap:6px;font:12px ui-monospace,monospace;color:#444}
.sw i{width:22px;height:22px;border-radius:6px;border:1px solid #0002;display:inline-block}
.tag{margin-left:auto;font:600 12px system-ui;padding:4px 10px;border-radius:999px;background:#1b1b1b;color:#fff}
.grid{display:grid;grid-template-columns:2.2fr 0.8fr;gap:14px;align-items:start}
.grid img{width:100%;border-radius:10px;display:block;border:1px solid #0001}
.stack{display:grid;gap:14px}
</style></head><body>
<header><h1>DevLabs: colour palette options</h1><p>Same site, five 60/30/10 palettes. Every one passes WCAG AA contrast for all text. Preview any live with <code>?palette=&lt;id&gt;</code> (for example <code>/?palette=navy</code>); pick one and it becomes the default with a one-line change.</p></header>
${shots.map(({ id, vars }) => `<section id="${id}"><div class="top"><h2>${names[id] ?? id}</h2><span class="mood">${moods[id] ?? ''}</span>
<div class="sw">${['60% base', '30% ink', '10% accent'].map((l, i) => `<span><i style="background:${vars[i]}"></i>${l} ${vars[i]}</span>`).join('')}</div>
<span class="tag">?palette=${id}</span></div>
<div class="grid"><div class="stack"><img src="${id}-hero.png" alt="${names[id]} home hero"><img src="${id}-speed.png" alt="${names[id]} speed strip"><img src="${id}-steps.png" alt="${names[id]} steps and call to action"></div>
<img src="${id}-mobile.png" alt="${names[id]} mobile hero"></div></section>`).join('\n')}
</body></html>`;
writeFileSync(`${out}/index.html`, html);
console.log('palettes:', ids.join(', '), '→', `${out}/index.html`);

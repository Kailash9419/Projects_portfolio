// Behaviour checks: nav, composer links, keyboard focus, 404.
import { chromium } from 'playwright-core';
const base = process.argv[2] ?? 'http://localhost:4322';
const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
const ok = (cond, msg) => console.log(`${cond ? 'PASS' : 'FAIL'}  ${msg}`);

await p.goto(base + '/', { waitUntil: 'load' });
ok((await p.locator('h1').count()) === 1, 'home has one h1');
ok((await p.locator('.nav__link[aria-current="page"]').textContent()) === 'Home', 'home nav item marked current');
await p.click('.nav__link:has-text("Work")');
await p.waitForURL('**/work/');
ok((await p.locator('article.project').count()) === 4, 'work page lists 4 projects');
ok((await p.locator('a.link-arrow[href^="https://"]').count()) === 3, '3 live-site links (offline project has none)');
await p.click('.nav__link:has-text("Contact")');
await p.waitForURL('**/contact/');

await p.click('.chip:has-text("Online store")');
await p.click('.chip:has-text("Bookings")');
await p.fill('input[name=name]', 'Asha');
await p.fill('input[name=business]', 'Asha Bakes');
await p.fill('textarea[name=message]', 'Need it before Diwali');
const wa = decodeURIComponent((await p.getAttribute('[data-wa]', 'href')).split('text=')[1]);
ok(wa === "Hi DevLabs! I'm Asha from Asha Bakes.\nI need: Online store and Bookings.\nNeed it before Diwali", 'WhatsApp link carries composed message');
ok((await p.getAttribute('[data-mail]', 'href')).startsWith('mailto:devbrostudio12@gmail.com?subject='), 'email link updated');
ok((await p.textContent('[data-preview]')).includes('Asha Bakes'), 'preview bubble updated');
await p.press('input[name=name]', 'Enter');
ok(p.url().endsWith('/contact/'), 'Enter does not submit anything or change the URL');

await p.goto(base + '/contact/');
await p.keyboard.press('Tab');
ok((await p.evaluate(() => document.activeElement?.className)).includes('skip-link'), 'first Tab reaches skip link');
const skipVisible = await p.evaluate(() => getComputedStyle(document.activeElement).opacity === '1');
ok(skipVisible, 'skip link visible when focused');
await p.click('summary:has-text("How long")');
ok(await p.locator('details:has(summary:has-text("How long"))').evaluate((d) => d.open), 'FAQ opens');

const r = await p.goto(base + '/nope/');
ok(r.status() === 404 && (await p.textContent('h1')).includes('wandered'), '404 page served');
await b.close();

// Renders static/og-image.png and static/apple-touch-icon.png. Needs Playwright (not a
// dependency): npx playwright install chromium, then node scripts/og.mjs
// The share image is the site's own banner, halfway through the job.
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { createServer } from 'vite';

const { chromium } = createRequire(import.meta.url)('playwright');
const server = await createServer({ server: { port: 5199 } });
await server.listen();
const browser = await chromium.launch();

const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce', colorScheme: 'light' });
await page.goto('http://localhost:5199/testing');
await page.waitForTimeout(3000);
await page.addStyleTag({
	content: `.site-header, .sticky-bar, .site-footer, .wrap:has(> main), .skip-link { display: none !important }
	.hero { height: 630px } .hero .wrap { max-width: none; padding-inline: 64px }
	.hero .text { padding-block: 56px 0; max-width: 900px } .hero h1 { font-size: 128px; line-height: .88 }
	.hero .eyebrow { display: none } .hero .lede { font-size: 30px }
	.hero .scene { max-height: none; height: 370px }`
});
await page.evaluate(() => {
	const set = (/** @type {string} */ q, /** @type {string} */ html) => (/** @type {HTMLElement} */ (document.querySelector(q)).innerHTML = html);
	set('h1', 'Terraform & OpenTofu<br>Cheat Sheet');
	set('.lede', 'Every sample run in both tools');
});
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: 'static/og-image.png' });

const icon = await browser.newPage({ viewport: { width: 180, height: 180 } });
await icon.setContent(`<style>body{margin:0;background:#f8dfc6;display:grid;place-items:center;height:100vh}svg{width:140px}</style>${readFileSync('static/favicon.svg', 'utf8')}`);
await icon.screenshot({ path: 'static/apple-touch-icon.png' });

await browser.close();
await server.close();

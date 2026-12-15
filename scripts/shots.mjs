// Screenshots of the plugin in English, from the English demo (~/Sites/meiliscout-demo-en).
// node scripts/shots.mjs <playwright dir> [name pattern], with the demo admin in MEILISCOUT_DEMO_EN_WP_ADMIN_USER and _PASSWORD
import { pathToFileURL } from 'node:url';
import { join } from 'node:path';

const [, , playwright, only] = process.argv; // `only`: a regular expression, to redo some of the shots
const { MEILISCOUT_DEMO_EN_WP_ADMIN_USER: user, MEILISCOUT_DEMO_EN_WP_ADMIN_PASSWORD: password } = process.env;
if (!user || !password) throw new Error('The demo admin is not in the environment');
const { chromium } = await import(pathToFileURL(join(playwright, 'index.mjs')).href);
const BASE = 'https://meiliscout-demo-en.ddev.site';
const OUT = new URL('../src/assets/shots/', import.meta.url).pathname;

const browser = await chromium.launch({ channel: 'chrome', args: ['--host-resolver-rules=MAP meiliscout-demo-en.ddev.site 127.0.0.1'] });
const desktop = { viewport: { width: 1280, height: 860 }, deviceScaleFactor: 2, ignoreHTTPSErrors: true };
const login = await browser.newContext(desktop);
const form = await login.newPage();
await form.goto(BASE + '/wp-login.php');
await form.fill('#user_login', user);
await form.fill('#user_pass', password);
await Promise.all([form.waitForURL(/wp-admin/), form.click('#wp-submit')]);
const session = await login.storageState();
await login.close();
const admin = await browser.newContext({ ...desktop, storageState: session });
const visitor = await browser.newContext(desktop);
const phone = await browser.newContext({ viewport: { width: 390, height: 780 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, ignoreHTTPSErrors: true });

async function shot(context, name, url, act) {
	if (only && !new RegExp(only).test(name)) return;
	const page = await context.newPage();
	try {
		await page.goto(BASE + url, { waitUntil: 'networkidle' });
		if (page.url().includes('wp-login.php')) throw new Error('not signed in');
		await page.addStyleTag({ content: '#wpadminbar{display:none!important} html{margin-top:0!important} #wpfooter,.notice,.update-nag{display:none!important}' });
		const clip = (await act?.(page)) ?? undefined;
		await page.waitForTimeout(1200);
		const jpeg = name.endsWith('.jpg');
		await page.screenshot({ path: OUT + name, ...(jpeg && { type: 'jpeg', quality: 88 }), ...(clip && { clip }) });
		console.log('ok', name);
	} catch (error) {
		console.log('FAILED', name, error.message.split('\n')[0]);
	}
	await page.close();
}
const app = '/wp-admin/admin.php?page=meiliscout#/';
const heading = (text) => async (page) => {
	await page.getByRole('heading', { name: text }).first().evaluate((el) => window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 40));
};

await shot(admin, 'admin-overview.jpg', app);
await shot(admin, 'admin-content-types.jpg', app + 'content');
await shot(admin, 'admin-content-fields.jpg', app + 'content#fields', heading(/custom fields/i));
await shot(admin, 'admin-search-weights.jpg', app + 'content#weights', async (page) => {
	await heading(/search weights/i)(page);
	const input = page.locator('.meiliscout-admin input[type="search"]').last();
	await input.fill('search');
});
await shot(admin, 'admin-indexation.jpg', app + 'indexation');
await shot(admin, 'admin-search-preview.jpg', app + 'search', async (page) => {
	await page.locator('.meiliscout-admin input[type="search"]').first().fill('search');
});
await shot(admin, 'admin-settings-connection.jpg', app + 'settings');
await shot(admin, 'admin-settings-realtime-queries.jpg', app + 'settings', heading(/queries/i));
await shot(admin, 'admin-listings.jpg', app + 'listings');
await shot(admin, 'setup-welcome.jpg', app + 'setup');
await shot(admin, 'setup-content.jpg', app + 'setup', async (page) => {
	const next = () => page.locator('.ms-setup button.is-primary, .ms-setup .ms-btn--primary, .ms-setup button:has-text("Continue"), .ms-setup button:has-text("Start"), .ms-setup button:has-text("go")').last().click();
	for (let i = 0; i < 2; i++) {
		await next();
		await page.waitForTimeout(1500);
	}
});

await shot(visitor, 'listings-php-listing.jpg', '/work/', async (page) => {
	await page.getByRole('heading', { name: 'Selected work' }).evaluate((el) => window.scrollTo(0, el.getBoundingClientRect().top - 24));
});
await shot(visitor, 'autosuggest-desktop.jpg', '/search/', async (page) => {
	// The theme's menu shows behind the panel: left out, so the crop can be wider than the field
	await page.addStyleTag({ content: '.wp-block-navigation{visibility:hidden}' });
	const input = page.locator('input[role="combobox"], .meiliscout-suggest input').first();
	await input.click();
	await input.pressSequentially('se', { delay: 120 });
	return { x: 250, y: 170, width: 740, height: 660 };
});
await shot(phone, 'listings-mobile-filters.jpg', '/work/', async (page) => {
	await page.getByRole('button', { name: /filter/i }).first().click();
});
await shot(phone, 'autosuggest-sheet.png', '/search/', async (page) => {
	const input = page.locator('.meiliscout-suggest input').first();
	await input.tap();
	await page.locator(':focus').pressSequentially('se', { delay: 120 });
});
// The home page's: a narrower window and no WordPress menu, so the interface stays readable once shown
const bare = '#adminmenumain,#adminmenuback,#adminmenuwrap{display:none!important} #wpcontent{margin-left:0!important}';
const close = await browser.newContext({ ...desktop, viewport: { width: 1060, height: 720 }, storageState: session });
await shot(close, 'home-weights.jpg', app + 'content#weights', async (page) => {
	await page.addStyleTag({ content: bare });
	await heading(/search weights/i)(page);
	await page.locator('.meiliscout-admin input[type="search"]').last().fill('search');
});
await shot(close, 'home-setup.jpg', app + 'setup', async (page) => {
	await page.addStyleTag({ content: bare });
	const next = () => page.locator('.ms-setup button.is-primary, .ms-setup .ms-btn--primary, .ms-setup button:has-text("Continue"), .ms-setup button:has-text("Start"), .ms-setup button:has-text("go")').last().click();
	for (let i = 0; i < 2; i++) {
		await next();
		await page.waitForTimeout(1500);
	}
});
await browser.close();

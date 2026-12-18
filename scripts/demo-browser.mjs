// A browser on one of the local demos, signed in or not, and its screenshots.
// The script that uses it is run with: <playwright dir> [name pattern]
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const DEMO_ADMIN = 'admin'; // the name and the password of a WordPress that only this machine reaches
const OUT = new URL('../src/assets/shots/', import.meta.url).pathname;
const DESKTOP = { locale: 'en-GB', viewport: { width: 1280, height: 860 }, deviceScaleFactor: 2 };

async function signIn(browser, base) {
	const context = await browser.newContext(DESKTOP);
	const page = await context.newPage();
	await page.goto(base + '/wp-login.php');
	await page.fill('#user_login', DEMO_ADMIN);
	await page.fill('#user_pass', DEMO_ADMIN);
	await Promise.all([page.waitForURL(/wp-admin/), page.click('#wp-submit')]);
	const session = await context.storageState();
	await context.close();
	return session;
}

async function capture(page, base, name, url, act) {
	const isEditor = url.includes('post-new');
	// The editor never stops calling the server
	await page.goto(base + url, { waitUntil: isEditor ? 'load' : 'networkidle' });
	if (page.url().includes('wp-login.php')) throw new Error('not signed in');
	const bar = isEditor ? '' : '#wpadminbar{display:none!important} html{margin-top:0!important} ';
	await page.addStyleTag({ content: bar + 'html{scrollbar-width:none} #wpfooter,.notice,.update-nag{display:none!important}' });
	const clip = (await act?.(page)) ?? undefined;
	await page.waitForTimeout(1200);
	const jpeg = name.endsWith('.jpg');
	await page.screenshot({ path: OUT + name, ...(jpeg && { type: 'jpeg', quality: 88 }), ...(clip && { clip }) });
}

export async function openDemo(base) {
	const [, , playwright, only] = process.argv; // `only`: a regular expression, to redo some of the shots
	const { chromium } = await import(pathToFileURL(join(playwright, 'index.mjs')).href);
	const browser = await chromium.launch();
	const storageState = await signIn(browser, base);
	let failed = false;

	return {
		admin: await browser.newContext({ ...DESKTOP, storageState }),
		close: await browser.newContext({ ...DESKTOP, viewport: { width: 1060, height: 720 }, storageState }),
		visitor: await browser.newContext(DESKTOP),
		phone: await browser.newContext({ ...DESKTOP, viewport: { width: 390, height: 780 }, isMobile: true, hasTouch: true }),
		async shot(context, name, url, act) {
			if (only && !new RegExp(only).test(name)) return;
			const page = await context.newPage();
			try {
				await capture(page, base, name, url, act);
				console.log('ok', name);
			} catch (error) {
				failed = true;
				console.log('FAILED', name, error.message.split('\n')[0]);
			}
			await page.close();
		},
		async finish() {
			await browser.close();
			process.exitCode = failed ? 1 : 0;
		},
	};
}

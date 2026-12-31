// Screenshots of the plugin in English, from the 700,000 shops that the meiliscout-demo repository installs.
// node scripts/shots.mjs <playwright dir> [name pattern]
import { openDemo } from './demo-browser.mjs';

const SEARCHED = 'boulangerie';
const TYPED = 'opti'; // finds shops, brands and a type of shop
const { admin, visitor, phone, close, shot, finish } = await openDemo('http://localhost:8093');
const app = '/wp-admin/admin.php?page=meiliscout#/';
const scrollTo = (locator, above) => locator.evaluate((el, gap) => { window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - gap); }, above);
const heading = (text) => (page) => scrollTo(page.getByRole('heading', { name: text }).first(), 40);
const tryWeights = async (page) => {
	await page.getByRole('tab', { name: 'Shops', exact: true }).click();
	await page.locator('.meiliscout-admin input[type="search"]').last().fill(SEARCHED);
};
const chooseContent = async (page) => {
	const next = () => page.locator('.ms-setup button.is-primary, .ms-setup .ms-btn--primary, .ms-setup button:has-text("Continue"), .ms-setup button:has-text("Start"), .ms-setup button:has-text("go")').last().click();
	for (let i = 0; i < 2; i++) {
		await next();
		await page.waitForTimeout(1500);
	}
};

await shot(admin, 'admin-overview.jpg', app);
await shot(admin, 'admin-content-types.jpg', app + 'content');
await shot(admin, 'admin-content-fields.jpg', app + 'content#fields', heading(/custom fields/i));
await shot(admin, 'admin-search-weights.jpg', app + 'content#weights', async (page) => {
	await heading(/search weights/i)(page);
	await tryWeights(page);
});
await shot(admin, 'admin-indexation.jpg', app + 'indexation');
await shot(admin, 'admin-search-preview.jpg', app + 'search', async (page) => {
	await page.locator('.meiliscout-admin input[type="search"]').first().fill(SEARCHED);
});
await shot(admin, 'admin-settings-connection.jpg', app + 'settings');
await shot(admin, 'admin-settings-realtime-queries.jpg', app + 'settings', heading(/queries/i));
await shot(admin, 'admin-listings.jpg', app + 'listings');
await shot(admin, 'setup-welcome.jpg', app + 'setup');
await shot(admin, 'setup-content.jpg', app + 'setup', chooseContent);

// The first pages are the shops of one import, all of the same type
await shot(visitor, 'listings-php-listing.jpg', '/shops/page/25/');
await shot(visitor, 'autosuggest-desktop.jpg', '/search/', async (page) => {
	const input = page.locator('.meiliscout-suggest input').first();
	await input.click();
	await input.pressSequentially(TYPED, { delay: 120 });
	await page.waitForTimeout(800);
	const field = await input.boundingBox();
	const last = await page.getByText('See all results').first().boundingBox();
	return { x: Math.max(0, field.x - 48), y: field.y - 60, width: 740, height: last.y + last.height - field.y + 120 };
});
await shot(phone, 'listings-mobile-filters.jpg', '/shops/', async (page) => {
	await page.getByRole('button', { name: /filter/i }).first().click();
});
await shot(phone, 'autosuggest-sheet.png', '/search/', async (page) => {
	await page.locator('.meiliscout-suggest input').first().tap();
	await page.locator(':focus').pressSequentially(TYPED, { delay: 120 });
});

// The map: its tiles come after the page
const TILES = 3500;
const EDITOR_MARKERS = 40; // few enough to have none overseas, so the map stays on France
// Brands of less than 1,000 shops: the map shows no more markers
const FRANCE = '/shops-map/?brand=biocoop';
const PARIS = '/shops-map/?brand=franprix&zone=48.9150,2.4600,48.8250,2.2100';
const NANTES = '/shops-map/?brand=biocoop&zone=47.2238,-1.5280,47.2038,-1.5630';
await shot(visitor, 'listings-map-listing.jpg', FRANCE, async (page) => {
	await scrollTo(page.locator('.meiliscout-listing'), 24);
	await page.waitForTimeout(TILES);
});
await shot(visitor, 'listings-map-area.jpg', PARIS, async (page) => {
	await scrollTo(page.locator('.meiliscout-listing'), 24);
	await page.waitForTimeout(TILES);
});
await shot(visitor, 'listings-map-popup.jpg', NANTES, async (page) => {
	const map = page.locator('.meiliscout-map__canvas');
	await scrollTo(map, 24);
	await page.waitForTimeout(TILES);
	const area = await map.boundingBox();
	const places = await page.locator('.meiliscout-map__marker').evaluateAll((markers) => markers.filter((marker) => !marker.textContent.trim()).map((marker) => marker.getBoundingClientRect().toJSON()));
	// The popup opens above its marker: one that leaves it enough room
	const place = places.find(({ x, y }) => x > area.x + 200 && x < area.x + area.width - 200 && y > area.y + 270 && y < area.y + area.height - 15);
	await page.mouse.click(place.x + place.width / 2, place.y + place.height / 2);
	await page.waitForTimeout(1500);
	return map.boundingBox();
});
await shot(phone, 'listings-map-mobile.jpg', FRANCE, async (page) => {
	await scrollTo(page.locator('.meiliscout-listing'), 20);
	await page.waitForTimeout(TILES);
});
await shot(admin, 'listings-editor-map-facet.jpg', '/wp-admin/post-new.php?post_type=page', async (page) => {
	await page.waitForTimeout(3000);
	// The welcome guide, then the patterns to start from
	const closeModal = page.locator('.components-modal__header button, .components-modal__frame button[aria-label="Close"]').first();
	for (let i = 0; i < 3 && (await closeModal.count()); i++) {
		await closeModal.click();
		await page.waitForTimeout(800);
	}
	// The block's toolbar would hide the map
	await page.addStyleTag({ content: '.block-editor-block-popover,.block-editor-block-list__block-popover{visibility:hidden!important}' });
	await page.evaluate((limit) => {
		const { createBlock, createBlocksFromInnerBlocksTemplate } = window.wp.blocks;
		const { dispatch } = window.wp.data;
		const title = ['core/post-title', { isLink: true, level: 3, style: { typography: { fontSize: '1.2rem' } } }];
		const inner = createBlocksFromInnerBlocksTemplate([['meiliscout/facet', { source: 'geo', type: 'map', limit }], ['core/post-template', { layout: { type: 'grid', columnCount: 3 } }, [title]]]);
		dispatch('core/editor').editPost({ title: 'Find a shop' });
		dispatch('core/block-editor').insertBlocks(createBlock('meiliscout/listing', { postTypes: ['shop'] }, inner));
		dispatch('core/block-editor').selectBlock(inner[0].clientId);
	}, EDITOR_MARKERS);
	await page.waitForTimeout(TILES + 2000);
});

// The home page's: a narrower window and no WordPress menu, so the interface stays readable once shown
const bare = '#adminmenumain,#adminmenuback,#adminmenuwrap{display:none!important} #wpcontent{margin-left:0!important}';
await shot(close, 'home-weights.jpg', app + 'content#weights', async (page) => {
	await page.addStyleTag({ content: bare });
	await heading(/search weights/i)(page);
	await tryWeights(page);
});
await shot(close, 'home-setup.jpg', app + 'setup', async (page) => {
	await page.addStyleTag({ content: bare });
	await chooseContent(page);
});
await finish();

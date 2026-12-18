// Copies the documentation of the plugin (its docs/ folder) into the site. The plugin's repository is
// the only source: fix a page there, then run this again.
// Screenshots: the plugin's are in French. Only the English ones of src/assets/shots are used (same
// relative path, "/" written "-"); an image without an English version is left out.
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';

const repo = resolve(process.argv[2] ?? join(homedir(), 'Sites/MeiliScout'));
const out = resolve('src/content/docs/docs');
const GITHUB = 'https://github.com/Pollora/MeiliScout/blob/main';

const pages = {
	'CONFIGURATION.md': ['configuration', 'Configuration', 'Connect WordPress to Meilisearch, choose what to index, run the first indexation and decide which queries are served.'],
	'LISTINGS_GUIDE.md': ['listings-guide', 'Listings, step by step', 'Build a filterable listing with facets in WordPress, in the block editor or in PHP, Blade and Twig.'],
	'AUTOSUGGEST_GUIDE.md': ['suggestions-guide', 'Search suggestions, step by step', 'Add a search field with instant suggestions to WordPress, in the editor or in code.'],
	'WEIGHTS_GUIDE.md': ['weights-guide', 'Search weights, step by step', 'Weight every field to decide what ranks first, per post type, and test the ranking live.'],
	'WP_QUERY.md': ['wp-query', 'WP_Query coverage', 'Which WP_Query arguments Meilisearch answers, and when a query falls back to MySQL.'],
	'TERM_QUERY.md': ['term-query', 'get_terms() coverage', 'How MeiliScout answers get_terms() and WP_Term_Query from Meilisearch.'],
	'LISTINGS.md': ['listings', 'Listings reference', 'Every option of the filterable listings: facets, URLs, SEO, languages, markup and styles.'],
	'AUTOSUGGEST.md': ['suggestions', 'Suggestions reference', 'Every option of the search suggestions: sources, templates, tokens and transports.'],
	'WEIGHTS.md': ['weights', 'Search weights reference', 'How search weights decide what ranks first, with Meilisearch federated search.'],
	'GEO.md': ['geo', 'Posts with a place', 'Query WordPress posts by distance or inside a map area with Meilisearch, and declare the places a listing shows on a map.'],
	'FIELDS.md': ['fields', 'Custom fields by name', 'ACF, Meta Box and WooCommerce fields shown by their names, and how to declare your own.'],
	'EMBEDDERS.md': ['embedders', 'Embedders and hybrid search', 'Semantic and hybrid search in WordPress with Meilisearch embedders.'],
	'FILTERS.md': ['filters', 'Filters', 'The WordPress hooks of MeiliScout, from what is indexed to the search parameters sent.'],
};

function link(target) {
	if (/^(https?:|mailto:|#)/.test(target)) return target;
	const [path, hash] = target.split('#');
	const anchor = hash ? `#${hash}` : '';
	if (pages[path]) return `/docs/${pages[path][0]}/${anchor}`;
	const file = path.startsWith('../') ? path.slice(3) : `docs/${path}`;
	return `${GITHUB}/${file}${anchor}`;
}


// The plugin's pages lay a picture next to its text with a two-column table whose header is empty. Here a
// picture is a block of its own, so such a table becomes its pictures and paragraphs; a table whose body is
// empty (its pictures had no English version) is dropped with its header.
const cells = (line) => line.trim().replace(/^\|/, '').replace(/\|$/, '').split(/(?<!\\)\|/).map((cell) => cell.trim());

function flattenTables(body) {
	const lines = body.split('\n');
	const out = [];
	for (let i = 0; i < lines.length; i++) {
		if (!lines[i].startsWith('|')) {
			out.push(lines[i]);
			continue;
		}
		let end = i;
		while (end < lines.length && lines[end].startsWith('|')) end++;
		const block = lines.slice(i, end);
		i = end - 1;
		const [header, , ...rows] = block;
		const filled = rows.filter((row) => cells(row).some(Boolean));
		if (filled.length === 0) continue;
		if (cells(header).some(Boolean)) {
			out.push(...block);
			continue;
		}
		for (const row of filled) {
			for (const cell of cells(row)) if (cell) out.push('', cell, '');
		}
	}
	return out.join('\n').replace(/\n{3,}/g, '\n\n');
}

const shot = (path) => path.replace(/^images\//, '').replaceAll('/', '-');

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
const missing = new Set();

for (const [source, [slug, title, description]] of Object.entries(pages)) {
	let body = readFileSync(join(repo, 'docs', source), 'utf8').replace(/^# .*\n/, '');
	// The sentences that announce French screenshots do not apply here
	body = body.replace(/[^.\n|]*[Ss]creenshots[^.\n|]*\bFrench\b[^.\n|]*\.[ \t]*/g, '');
	body = body.replace(/!\[([^\]]*)\]\((images\/[^)]+)\)/g, (match, alt, path) => {
		const name = shot(path);
		if (existsSync(join('src/assets/shots', name))) return `![${alt}](../../../assets/shots/${name})`;
		missing.add(path);
		return '';
	});
	body = flattenTables(body);
	body = body.replace(/(?<!!)\]\(([^)\s]+)\)/g, (match, target) => (target.startsWith('../../../') ? match : `](${link(target)})`));
	const front = ['---', `title: ${JSON.stringify(title)}`, `description: ${JSON.stringify(description)}`, `editUrl: https://github.com/Pollora/MeiliScout/edit/main/docs/${source}`, '---'];
	writeFileSync(join(out, `${slug}.md`), `${front.join('\n')}\n${body}`);
}

writeFileSync(join(out, 'index.md'), readFileSync('scripts/docs-index.md', 'utf8'));
console.log(`docs: ${Object.keys(pages).length} pages; ${missing.size} French screenshots left out`);
for (const path of missing) console.log(`  no English version: ${path}`);

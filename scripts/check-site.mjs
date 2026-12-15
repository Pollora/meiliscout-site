// After the build: every internal link and image points at a file that exists, and every page has one
// h1, a description and a canonical URL.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = new URL('../dist', import.meta.url).pathname;
const walk = (dir) => readdirSync(dir).flatMap((n) => (statSync(join(dir, n)).isDirectory() ? walk(join(dir, n)) : [join(dir, n)]));
const problems = [];
const pages = walk(dist).filter((f) => f.endsWith('.html') && !f.endsWith('404.html'));
for (const file of pages) {
	const html = readFileSync(file, 'utf8').replace(/<script[\s\S]*?<\/script>/g, '');
	const page = file.slice(dist.length);
	const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
	if (h1 !== 1) problems.push(`${page}: ${h1} h1`);
	if (!/<meta name="description"/.test(html)) problems.push(`${page}: no description`);
	if (!/<link rel="canonical"/.test(html)) problems.push(`${page}: no canonical`);
	for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"#?]*)[^"]*"/g)) {
		if (url.startsWith('//')) continue;
		const target = join(dist, url.endsWith('/') ? `${url}index.html` : url);
		if (!existsSync(target)) problems.push(`${page}: broken ${url}`);
	}
}
if (problems.length) {
	console.error(problems.join('\n'));
	process.exit(1);
}
console.log(`check-site: ${pages.length} pages, links, titles and descriptions in order`);

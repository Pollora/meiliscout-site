import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import satori from 'satori';
import sharp from 'sharp';

const file = (path: string) => readFileSync(resolve(process.cwd(), path));
const fonts = [
	{ name: 'Gabarito', weight: 800 as const, data: file('node_modules/@fontsource/gabarito/files/gabarito-latin-800-normal.woff') },
	{ name: 'Instrument', weight: 500 as const, data: file('node_modules/@fontsource/instrument-sans/files/instrument-sans-latin-500-normal.woff') },
];
const logo = `data:image/svg+xml;base64,${file('src/assets/brand/logo-dark.svg').toString('base64')}`;
const h = (type: string, style: object, children?: unknown, props: object = {}) => ({ type, props: { style, children, ...props } });

export const getStaticPaths = (async () => {
	const titles: Record<string, string> = { index: 'Instant, relevant search for WordPress. Powered by Meilisearch.', features: 'What MeiliScout does' };
	for (const p of await getCollection('features')) titles[`features/${p.id}`] = p.data.title;
	for (const d of await getCollection('docs')) titles[d.id] = d.data.title;
	return Object.entries(titles).map(([slug, title]) => ({ params: { slug }, props: { title } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute<{ title: string }> = async ({ props }) => {
	const svg = await satori(
		h('div', { width: 1200, height: 630, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 80, background: '#14002b', color: '#fff' }, [
			h('div', { display: 'flex', alignItems: 'center', gap: 20, fontFamily: 'Gabarito', fontSize: 40 }, [h('img', {}, undefined, { src: logo, width: 330, height: 61 })]),
			h('div', { display: 'flex', fontFamily: 'Gabarito', fontSize: props.title.length > 40 ? 68 : 84, lineHeight: 1.05, letterSpacing: -2, maxWidth: 1000 }, props.title),
			h('div', { display: 'flex', justifyContent: 'space-between', fontFamily: 'Instrument', fontSize: 28, color: '#c9b6ee', borderTop: '4px solid #c81f74', paddingTop: 28 }, [h('div', {}, 'Meilisearch for WordPress'), h('div', {}, 'A Pollora product')]),
		]) as never,
		{ width: 1200, height: 630, fonts },
	);
	return new Response(new Uint8Array(await sharp(Buffer.from(svg)).png().toBuffer()), { headers: { 'Content-Type': 'image/png' } });
};

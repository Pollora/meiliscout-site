import { getCollection } from 'astro:content';

export const repo = 'https://github.com/Pollora/MeiliScout';

export const features = async () => (await getCollection('features')).sort((a, b) => a.data.order - b.data.order);

/** The latest release, read from GitHub at build time; the pages say nothing of it when GitHub does not answer. */
let version: Promise<string | null> | undefined;
export const latestVersion = () =>
	(version ??= fetch('https://api.github.com/repos/Pollora/MeiliScout/releases/latest', { headers: { 'User-Agent': 'meiliscout-site' } })
		.then((r) => (r.ok ? r.json() : null))
		.then((r: any) => r?.tag_name ?? null)
		.catch(() => null));

/** The colour of each feature, by its order: the home tiles and the feature pages share it. */
export const tones = ['pink', 'mint', 'pink', 'violet', 'ink', 'mint', 'ink', 'pink', 'violet'];

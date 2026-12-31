// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLlmsTxt from 'starlight-llms-txt';

// The public domain: change it here (or set SITE_URL on Vercel) when it is chosen.
const site = process.env.SITE_URL ?? 'https://meiliscout.pollora.dev';

export default defineConfig({
	site,
	trailingSlash: 'always',
	// No inline script: the Content-Security-Policy of vercel.json allows scripts by origin
	vite: { build: { assetsInlineLimit: 0 } },
	integrations: [
		starlight({
			title: 'MeiliScout',
			disable404Route: true,
			description: 'Meilisearch for WordPress.',
			logo: { light: './src/assets/brand/logo.svg', dark: './src/assets/brand/logo-dark.svg', alt: 'MeiliScout', replacesTitle: true },
			favicon: '/favicon.svg',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/Pollora/MeiliScout' }],
			customCss: [
				'@fontsource-variable/gabarito',
				'@fontsource-variable/instrument-sans',
				'@fontsource-variable/jetbrains-mono',
				'./src/styles/tokens.css',
				'./src/styles/docs.css',
			],
			routeMiddleware: './src/routeData.ts',
			components: { Footer: './src/components/docs/Footer.astro' },
			plugins: [starlightLlmsTxt({ projectName: 'MeiliScout', description: 'MeiliScout is an open-source WordPress plugin that connects WordPress to Meilisearch: indexing, WP_Query and get_terms(), filterable listings, search suggestions.' })],
			sidebar: [
				{ label: 'Start here', items: ['docs', 'docs/configuration'] },
				{ label: 'Guides', items: ['docs/listings-guide', 'docs/suggestions-guide', 'docs/weights-guide'] },
				{ label: 'Reference', items: ['docs/wp-query', 'docs/term-query', 'docs/listings', 'docs/suggestions', 'docs/weights', 'docs/geo', 'docs/fields', 'docs/embedders', 'docs/filters'] },
				{ label: 'Changelog', link: 'https://github.com/Pollora/MeiliScout/blob/main/CHANGELOG.md' },
			],
		}),
	],
});

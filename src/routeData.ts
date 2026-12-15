import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

/** Each documentation page gets its own social preview. */
export const onRequest = defineRouteMiddleware((context) => {
	const { starlightRoute } = context.locals;
	const image = new URL(`/og/${starlightRoute.id || 'index'}.png`, context.site).href;
	starlightRoute.head.push(
		{ tag: 'meta', attrs: { property: 'og:image', content: image } },
		{ tag: 'meta', attrs: { name: 'twitter:image', content: image } },
	);
});

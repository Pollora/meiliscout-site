# MeiliScout website

Product site and documentation of [MeiliScout](https://github.com/Pollora/MeiliScout). Astro 6 + Starlight, static, for Vercel.

    npm install
    npm run dev
    npm run build        # also checks the Content-Security-Policy, internal links, h1 and meta

- **Domain**: `https://meiliscout.pollora.dev` (`astro.config.mjs`, or `SITE_URL`).
- **Documentation**: `src/content/docs/` is generated, never edit it. `npm run sync-docs [path to the plugin]`
  copies the plugin's `docs/` (not `docs/plans`); the intro page is `scripts/docs-index.md`.
- **Screenshots**: English only, in `src/assets/shots/`, taken by `scripts/shots.mjs` from the 700,000
  shops that the `meiliscout-demo` repository installs on port 8093 (Docker; OpenStreetMap data). The figures of
  `/features/scale/` come from its measuring scripts. A doc image without an English version is left out.
- **Feature pages**: `src/content/features/*.md`. Facts come from the plugin's documentation.
- **Home page demo**: `components/Listing.astro` is an illustration, not a Meilisearch.
- **Example data**: `src/data/shops.ts` (twelve real shops from OpenStreetMap), used by the example of the home page.

# Tracking plan

Site: https://meiliscout.pollora.dev

| Item | Value |
| --- | --- |
| GTM account / container | AmphiBee / `meiliscout.pollora.dev` (`GTM-NC6FVM4M`, id 327870451) |
| GA4 property | MeiliScout, account AmphiBee, Measurement ID `G-STDWL2JNWD` |
| Container export | `tracking/gtm-container.json` (import with Admin, Import container, Merge) |
| Code | `src/data/analytics.ts`, `src/components/Analytics.astro`, `src/components/ConsentBanner.astro` |

## Consent

Consent Mode v2, everything denied by default. Only `analytics_storage` is ever granted, when the visitor accepts the banner. The choice is kept in `localStorage` (`meiliscout-consent`) for 13 months. GTM loads on idle, and only the Google tag runs before consent (cookieless pings). The "Cookie settings" button in both footers reopens the banner (`[data-consent-open]`).

## Events (dataLayer, GTM custom event triggers, GA4 event tags)

| Event | When | Parameters |
| --- | --- | --- |
| `cta_click` | Click on a `[data-cta]` element, a link to `/docs/` or `/features/` from a marketing page, or an outbound link to GitHub, Pollora or AmphiBee | `cta_name`, `cta_location`, `link_url` |
| `copy_code` | Click on the install command copy button, or on a code block's copy button in the docs | `code_language` (`shell` for the install command), `cta_location` |
| `search` | Docs search (Pagefind) input, 3 characters or more, after 1.2 s without typing | `search_term` |

Every page also sends `content_group` with the Google tag config: `Home`, `Features`, `Docs / Start here`, `Docs / Guides`, `Docs / Reference`, `Not found` or `Other`.

An event fired just before a page change is kept in `sessionStorage` (`meiliscout-pending-event`) and pushed on the next page.

## GA4 custom dimensions (event scope)

`cta_name`, `cta_location`, `link_url`, `code_language`, `search_term`. `content_group` is a built-in parameter.

## Adding a conversion

1. Add `data-cta="<name>"` to the element (`cta_location` is derived from the page section), or a new `dataLayer.push` in `Analytics.astro`.
2. In GTM, add a custom event trigger and a GA4 event tag (copy `GA4 event - cta_click`), publish.
3. In GA4, Admin, Events, mark the event as a key event.

## Checking

GTM Preview on the live site, then GA4 DebugView. Accept the banner first: without consent no event is stored.

## Status (2026-12-15)

Container version 2 published, five custom dimensions registered in GA4. Checked on the live site with a clean browser: banner, GTM and gtag load under the enforced CSP (no violation), `page_view` and `copy_code` reach GA4 after consent. GA4 batches hits, so an event shows a few seconds after the click. Content blockers in a browser stop GTM, so a test browser must have none.

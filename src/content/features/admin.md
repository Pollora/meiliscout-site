---
order: 8
nav: Admin and CLI
title: An admin that tells you what is happening
seoTitle: "Meilisearch admin and WP-CLI for WordPress | MeiliScout"
description: "See the state of your indexes, what is indexed, the queries served and the fallbacks, preview searches, and run it all from WP-CLI."
summary: Health, fallbacks, previews and checks, in the admin or WP-CLI.
doc: /docs/configuration/#7-check-that-it-works
docLabel: Check that it works
---

## In the dashboard

- Index health, real-time mode, recent operations and failed tasks you can retry.
- A search preview over your content, and a `WP_Query` tester.
- Listings, their checks and their SEO rules.
- Configuration export and import.

## On the command line

```sh
wp meiliscout check-queries    # MySQL and Meilisearch, compared
wp meiliscout check-listings   # counts against MySQL, URLs over HTTP
wp meiliscout bench-listings   # a listing, timed
```

API keys never reach the browser: the admin only learns whether one is set.

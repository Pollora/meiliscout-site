---
order: 7
nav: Multilingual
title: Meilisearch on Polylang and WPML sites
seoTitle: "Meilisearch for Polylang and WPML | MeiliScout"
description: "Queries and filterable listings that respect the language on Polylang and WPML sites: translated routes, translated URL prefixes and hreflang."
summary: Queries and listings that respect the visitor's language.
doc: /docs/listings/#languages
docLabel: How languages work
---

## Queries in the right language

On Polylang and WPML sites, a query served by Meilisearch is filtered by language as WordPress would filter it. What cannot be translated faithfully runs on MySQL.

## Listings translated, not duplicated

One listing serves its translated pages: routes and URL prefixes per language, a language switcher and hreflang that keep the filters, SEO rules per language.

Search suggestions carry the request's language for posts. Terms of every language are still suggested.

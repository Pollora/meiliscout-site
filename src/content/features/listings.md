---
order: 2
nav: Listings
title: Filterable listings with facets, built for search engines
seoTitle: "WordPress faceted search and filters | MeiliScout"
description: "Faceted listings for WordPress: live counts, sorting, clean URLs and SEO rules. In the block editor or in PHP, Blade and Twig. Works without JavaScript."
summary: Facets with live counts, one clean URL per view, and SEO you control.
doc: /docs/listings-guide/
docLabel: Build a listing step by step
---

## Facets that count themselves

Taxonomies, custom fields, numeric ranges, dates, booleans and authors become facets, and places [a map](/features/map/). Meilisearch counts them, and the visitor's browser asks it directly, with a token that can only search the listing's posts.

## In the editor or in code

Insert the **Filterable listing** block and style it with the core's own blocks. Or declare it in PHP and print it whole, or part by part, from PHP, Blade or Twig:

```php
meiliscout_register_listing('projects', [
    'post_types' => ['project'],
    'route'      => ['page' => 42],
    'facets'     => [
        'type'  => ['source' => 'taxonomy:project_type', 'path' => 'type'],
        'price' => ['source' => 'meta:_price', 'type' => 'range'],
        'year'  => ['source' => 'date', 'display' => 'chips'],
    ],
]);
```

## One view, one URL

```
/projects/type-redesign/page/2/?sector=Culture
```

Other spellings of the same view are redirected. Views worth indexing are links that search engines can follow; the others are `noindex, follow`.

- Titles, descriptions, headings, introductions and FAQ per view, importable as CSV.
- Works with Yoast SEO, Rank Math, SEOPress, All in One SEO, or WordPress alone.
- `ItemList`, `FAQPage` and breadcrumb structured data, and a sitemap of the indexable views.

## It still works without JavaScript

The filters are a `GET` form and the pages are real links. With a keyboard or a screen reader, focus stays where you left it and the number of results is announced.

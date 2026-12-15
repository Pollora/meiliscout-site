---
order: 1
nav: WP_Query
title: WP_Query on Meilisearch, with MySQL's answer
seoTitle: "WP_Query with Meilisearch in WordPress | MeiliScout"
description: "Serve WP_Query and get_terms() from Meilisearch without changing your theme. Same posts, same order, same totals, or MySQL answers instead."
summary: The same posts, order and totals as MySQL, or MySQL answers and says why.
doc: /docs/wp-query/
docLabel: See every argument covered
---

## Translate or fall back

Every argument of a query is either translated faithfully to Meilisearch, or the whole query runs on MySQL and the reason is recorded. MeiliScout never answers a query with a clause left out.

Posts are loaded from the database, so your templates receive ordinary `WP_Post` objects. `found_posts` and `max_num_pages` are the ones WordPress would have computed.

One difference is on purpose: a text search (`s`) is ranked by relevance and forgives typos, so its results are not ordered as a MySQL `LIKE` would order them.

## Nothing to rewrite

Ask for Meilisearch query by query:

```php
$query = new WP_Query([
    'post_type'       => 'product',
    'tax_query'       => [['taxonomy' => 'product_cat', 'field' => 'slug', 'terms' => 'shoes']],
    'meta_query'      => [['key' => 'price', 'value' => 100, 'compare' => '<=', 'type' => 'NUMERIC']],
    'use_meilisearch' => true,
]);

$query->meiliscout; // served or not, why, and the search sent
```

Or let the settings cover a whole kind of query: the site search, archives, REST API searches, admin lists, term queries. All are off on a new install, so you turn them on one at a time.

## You can see what happened

- The `X-MeiliScout` response header and a Query Monitor panel.
- A query tester in the admin: paste arguments, get "served" or the reason.
- The MySQL fallbacks of the last 24 hours, grouped by reason (`unindexed_meta:price`, `unsupported_arg:perm`...).
- `wp meiliscout check-queries` runs queries on both engines and compares the results. It exits with an error on any difference.

## get_terms() too

`WP_Term_Query` is answered the same way, from a taxonomies index: the same terms, in the same order and shape, down to the array keys.

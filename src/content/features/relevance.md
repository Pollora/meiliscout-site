---
order: 5
nav: Search weights
title: You decide what ranks first
seoTitle: "Search weights for WordPress | MeiliScout"
description: "Weight titles, content, terms and custom fields per post type, then test the ranking live before you save. ACF, Meta Box and WooCommerce fields by name."
summary: Weight every field, then test the ranking live.
doc: /docs/weights-guide/
docLabel: Tune weights step by step
---

## Weight every field

For each post type, decide how much the title, excerpt, content, terms and each indexed custom field count, from 0 to 10. A weight of 0 takes the field out of the search.

Type a query next to the weights: the results show which field ranked each one. Change a weight and the order changes before anything is saved.

## Fields by their names

ACF, Meta Box and WooCommerce fields appear as *Project › Client sector* or *WooCommerce › Price*, not as raw meta keys. Declare your own with `meiliscout_register_meta_field()`.

## How it works

Meilisearch orders the fields of an index but has no weight per field. MeiliScout makes weights at search time with a federated search: one query per weight, merged into one list by Meilisearch, in a single HTTP call.

Weights apply to searches ordered by relevance and to the suggestion fields. Listings are ordered by their own sorts.

---
order: 3
nav: Map
title: A store locator your visitors filter by moving the map
seoTitle: "WordPress store locator and map filter | MeiliScout"
description: "Show a WordPress listing on a map: moving it filters the results and the counts. Grouped markers, shareable URLs, OpenStreetMap tiles, no API key."
summary: The results on a map. Moving it filters them.
doc: /docs/listings-guide/#41-a-map-of-the-results
docLabel: Add a map step by step
---

## The map is a filter

Stores, offices, events, homes for sale: the listing's results show on a map, next to its other facets. Move or zoom it, and the results are those of the area it shows. So are the counts: *Supermarket 12* means twelve supermarkets in sight.

The other filters work the other way too. Tick *Bakery*, and the markers left are bakeries.

## Near markers are grouped

Places close to each other become one marker with their number, which opens as you zoom in. A popup shows the post's image and title; a few lines of JavaScript add an address or a phone number.

## A block, or one line of code

In the block editor, add a **Facet** block and choose *Place, on a map*: the real map shows while you edit. In PHP, say where your posts keep their coordinates, then add the facet:

```php
meiliscout_register_geo('shop', 'location', public: true);

meiliscout_register_listing('shops', [
    'post_types' => ['shop'],
    'facets'     => [
        'zone' => ['source' => 'geo', 'label' => 'Map'],
        'brand' => ['source' => 'taxonomy:shop_brand'],
    ],
]);
```

ACF and Meta Box map fields are read as they are, and so are two fields, one for the latitude and one for the longitude.

## An area has its URL

```
/shops/?zone=48.915,2.46,48.825,2.21&brand=franprix
```

Send the link, and the same area opens with the same filters. These views are `noindex`, so search engines keep to the pages you want found.

## No API key, and nothing loaded too early

The map is [Leaflet](https://leafletjs.com) with [OpenStreetMap](https://www.openstreetmap.org/copyright) tiles, both open source. Nothing of it loads until the map comes near the screen. For a busy site, one filter points it at your own tile provider.

- The arrow keys move the map, `+` and `-` zoom it.
- Without JavaScript the map is hidden, and the listing still works.
- The markers take your theme's accent color.

A map shows up to 1,000 markers: on a larger site, visitors filter first, by brand or by type.

The shops on the screenshots come from [a site with 700,690 of them](/features/scale/). Data © OpenStreetMap contributors; the brands are not MeiliScout customers.

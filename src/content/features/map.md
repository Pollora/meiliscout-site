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

Click a result in the list, and the map zooms to its marker and opens its popup, without filtering on the new area. One option turns it on: `'popup_from_results' => true`.

## One icon per kind of place

Pick a taxonomy, give a picture for some of its terms, and those markers show it instead of the pin: restaurants, bakeries, warehouses. The other terms keep the pin, with a class of their own to color it in CSS.

```php
'zone' => [
    'source' => 'geo',
    'icons'  => [
        'taxonomy' => 'store_type',
        'urls'     => ['shop' => get_theme_file_uri('img/shop.svg')],
        'size'     => [40, 40],
    ],
],
```

## It opens where your visitors are

A map shows all its markers, so a listing of a whole country opens on the country. Give it a view, a centre and a zoom, and it opens there until a filter is ticked; then it shows the results, and goes back to its view when the filters are removed. A PHP filter can work out that view for each visitor, from their region for instance.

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

ACF and Meta Box map fields are read as they are, and so are two fields, one for the latitude and one for the longitude. The icons, the opening view and the popups from the results are set in PHP.

## An area has its URL

```
/shops/?zone=48.915,2.46,48.825,2.21&brand=franprix
```

Send the link, and the same area opens with the same filters. These views are `noindex`, so search engines keep to the pages you want found.

## No API key, and nothing loaded too early

The map is [Leaflet](https://leafletjs.com) with [OpenStreetMap](https://www.openstreetmap.org/copyright) tiles, both open source. Nothing of it loads until the map comes near the screen. For a busy site, one filter points it at your own tile provider.

- The arrow keys move the map, `+` and `-` zoom it.
- Without JavaScript the map is hidden, and the listing still works.
- The pins take your theme's accent color.

A map shows up to 1,000 markers: on a larger site, visitors filter first, by brand or by type.

The shops on the screenshots come from [a site with 700,690 of them](/features/scale/). Data © OpenStreetMap contributors; the brands are not MeiliScout customers.

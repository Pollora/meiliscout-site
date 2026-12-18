---
order: 10
nav: At scale
title: 700,000 shops, filtered while you type
seoTitle: "Faceted search on a large WordPress site | MeiliScout"
description: "We put 700,690 shops in one WordPress and measured MeiliScout: indexing time, disk space, filters and search, with the method to run it again."
summary: Measured on 700,690 shops in one WordPress.
doc: /docs/configuration/
docLabel: Index a large site
---

## One WordPress, every named shop in France

To see how MeiliScout behaves on a large site, we imported the shops of France from OpenStreetMap: 700,690 posts, each with a picture, a type, a region, a department, coordinates and, for the large chains, a brand. All of it ran on a laptop.

| What we measured | Result |
|---|---|
| Indexing everything, until Meilisearch had finished | 5 min 22 s |
| Disk space used by Meilisearch | 9.2 GB |
| Counts of the five filters, as the browser receives them | 8 ms (95% under 16 ms) |
| Twelve results, rendered by WordPress | 75 ms (95% under 83 ms) |

The last two lines are medians over 75 searches, with and without filters, some of them misspelled.

## The same search, with and without MeiliScout

Ten common words, searched through `WP_Query` on the same machine and the same posts:

| | Median | Slowest |
|---|---|---|
| WordPress alone (MariaDB) | 281 ms | 295 ms |
| With MeiliScout | 3 ms | 24 ms |

The two do not return exactly the same results: Meilisearch accepts typos and ranks by relevance.

## Index it in chunks

Each chunk runs in its own process, so memory does not build up:

```sh
wp meiliscout index --chunk-size=50000
```

## What to know before you start

- These posts are short: a name, a type and an address. Long articles take more time and more disk space.
- The browser, WordPress and Meilisearch were on the same machine. Over the internet, add the network.
- A filter counts up to 1,000 values, so we left out the types and the brands with fewer than 25 shops.
- A map shows up to 1,000 markers. Filter first, by brand for example, to see every place.
- MeiliScout counts up to 10,000 results by default. We raised *Maximum results per query* to count them all.

Measured in December 2026 with Meilisearch 1.57, PHP 8.4 and MariaDB 11, on an Intel Core Ultra 7 258V with 32 GB of memory. The scripts are in the `meiliscout-demo` repository.

Data: [Base Nationale des Commerces Ouverte](https://www.data.gouv.fr/datasets/base-nationale-des-commerces-ouverte), © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), under the ODbL. The brands are in the data; they are not MeiliScout customers.

---
order: 5
nav: Indexing
title: An index that keeps up with your content
seoTitle: "Index WordPress content in Meilisearch | MeiliScout"
description: "Index posts, pages, custom post types, taxonomies and custom fields in Meilisearch, in real time, with full reindexing that causes no downtime."
summary: Real-time updates, and full rebuilds without downtime.
doc: /docs/configuration/
docLabel: Read the configuration guide
---

## You choose what goes in

Post types, taxonomies, custom fields and media, picked in the admin. A setup assistant opens on a new install and walks you to the first indexation.

## Kept up to date

A content saved, changed or deleted is sent to Meilisearch at the end of the request, so the editor does not wait, or grouped through a WP-Cron queue on very busy sites.

## Rebuilt without downtime

A full indexation builds new indexes beside the old ones and switches when done. Searches keep reading the previous index meanwhile.

```sh
wp meiliscout index
wp meiliscout status
```

## For other plugins too

Declare your own indexes, keep them updated with `meiliscout_sync_items()`, and move the whole configuration to another site with `wp meiliscout export` and `import`.

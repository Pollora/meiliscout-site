---
title: MeiliScout documentation
description: "Documentation of MeiliScout, the WordPress plugin for Meilisearch: installation, configuration, listings, search suggestions and reference."
---

MeiliScout connects WordPress to [Meilisearch](https://www.meilisearch.com/): posts and terms indexed as they change, `WP_Query` and `get_terms()` answered by Meilisearch when the answer is exactly MySQL's, filterable listings and search suggestions.

## Requirements

- PHP 8.3 or later, WordPress 6.6 or later (6.9 for the front listings).
- A Meilisearch instance (1.x), its URL and an admin key.

## Install

With Composer (Bedrock, Pollora):

```sh
composer require pollora/meiliscout:^3.0
```

Or download the zip of the [latest release](https://github.com/Pollora/MeiliScout/releases/latest), which ships its dependencies, and install it like any plugin. Then activate it: a setup assistant opens and takes you to the first indexation.

## Where to go next

- [Configuration](/docs/configuration/): connect, index, serve queries, deploy.
- [Build a filterable listing](/docs/listings-guide/), [with a map](/docs/listings-guide/#41-a-map-of-the-results).
- [Add search suggestions](/docs/suggestions-guide/).
- [What WP_Query arguments are served](/docs/wp-query/).

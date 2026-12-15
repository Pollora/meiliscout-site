---
order: 6
nav: Hybrid search
title: Search by meaning, not only by keywords
seoTitle: "WordPress semantic and hybrid search | MeiliScout"
description: "Declare Meilisearch embedders in code and run hybrid searches from WP_Query. If the embedder fails, the search runs on keywords."
summary: Meilisearch embedders declared in code, with a keyword fallback.
doc: /docs/embedders/
docLabel: Set up an embedder
---

## An embedder, declared once

```php
meiliscout_register_embedder('mistral', [
    'source'     => 'rest',
    'url'        => 'https://api.mistral.ai/v1/embeddings',
    'apiKey'     => 'MISTRAL_API_KEY', // a constant or environment variable
    'dimensions' => 1024,
    'request'    => ['model' => 'mistral-embed', 'input' => ['{{text}}', '{{..}}']],
    'response'   => ['data' => [['embedding' => '{{embedding}}'], '{{..}}']],
]);
```

The API key is read when the settings are sent. It is never stored in WordPress, nor included in a configuration export.

## Then a normal query

Add `meiliscout_hybrid` to a search `WP_Query`. When the embedder fails, the search runs again on keywords, on Meilisearch, and the fallback is recorded.

## Know the cost

A full rebuild embeds every document again, with your provider. A token given to a browser cannot forbid hybrid searches: on an index with an embedder, prefer the `rest` transport for suggestion fields and listings.

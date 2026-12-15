---
order: 3
nav: Suggestions
title: Instant search suggestions for WordPress
seoTitle: "WordPress instant search autocomplete | MeiliScout"
description: "A search field that suggests posts and terms as visitors type, asked straight to Meilisearch. A block or PHP, accessible, full screen on phones."
summary: Suggestions as visitors type, straight from Meilisearch.
doc: /docs/suggestions-guide/
docLabel: Add a search field step by step
---

## WordPress stays out of the way

While the visitor types, the browser asks Meilisearch directly. No PHP runs per keystroke. The field uses a key that can only search, and a token it cannot widen: published posts of the chosen types, without a password.

```php
meiliscout_register_suggest('site', [
    'sources' => [
        'posts'  => ['post_types' => ['post', 'page'], 'limit' => 5, 'label' => 'Pages'],
        'topics' => ['type' => 'terms', 'taxonomies' => ['category'], 'limit' => 3],
    ],
]);
```

## Three ways in

A **Search with suggestions** block, a setting on the core Search block, or `meiliscout_suggest()` in a template.

## Made for phones and keyboards

- On a phone the field opens as a full-screen sheet that follows the keyboard, closed by the back button.
- Arrow keys, Escape and screen readers work.
- Recent searches stay in the visitor's browser.

## Draw it your way

A suggestion can be drawn with HTML, PHP, Blade, Twig or a JavaScript function. The default follows your theme.

If browsers cannot reach your Meilisearch, the `rest` transport sends the searches through WordPress.

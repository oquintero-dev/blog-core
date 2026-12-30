---
title: Astro islands, explained for Java developers
description: Why almost all of this page is plain HTML, and what makes the dark mode button different.
pubDate: 2026-12-28
tags: [Astro, React, Java]
translationKey: astro-islands
cover:
  src: ./cover.png
  alt: Gray blocks with one highlighted, which stands for the interactive island
---

Many sites send the whole page as a JavaScript application, even when most of it is text. Astro does the opposite: it sends HTML and only adds JavaScript where something is interactive. That interactive piece is called an **island**.

## The Thymeleaf comparison

An Astro page is like a Thymeleaf template that runs only once, when the site is built. The result is an HTML file that any server can deliver.

| In Spring                       | In Astro                       |
| ------------------------------- | ------------------------------ |
| Thymeleaf template              | `.astro` component             |
| Processed on every request      | Processed at build time        |
| Controller that fills the model | Code between `---`             |
| `@Lazy` bean                    | Island with `client:visible`   |

## An island on this blog

The dark mode button in the header is a React island:

```astro
<ThemeToggle label={site.text.darkMode} client:idle />
```

Without the `client:idle` directive the button would show up but ignore clicks: only its HTML would be sent.

## When it wakes up

- `client:load`: as soon as the page loads.
- `client:idle`: when the browser is idle.
- `client:visible`: when the reader reaches that part.

## The cost

React weighs about 65 KB compressed, and it is downloaded even if the island is a single button. It is worth asking whether you need a framework or just a few lines of JavaScript.

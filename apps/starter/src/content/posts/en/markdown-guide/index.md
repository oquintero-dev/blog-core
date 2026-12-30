---
title: Markdown guide for writing on this blog
description: Everything you can use in a post, with its syntax and the result.
pubDate: 2026-12-29
tags: [Markdown, Guides]
translationKey: markdown-guide
cover:
  src: ./cover.png
  alt: Lines of text and a code block on a green background
---

Posts are written in Markdown: plain text with a few marks that the site turns into HTML. This guide shows what you can use, and works as a template to copy from.

## Post data

Every file starts with a block between `---` called _frontmatter_:

```yaml
---
title: My first post
description: A sentence shown in the post list and in search engines.
pubDate: 2026-12-29
updatedDate: 2027-01-10
tags: [Java, Astro]
draft: true
translationKey: my-first-post
cover:
  src: ./cover.png
  alt: Description of the image
---
```

| Field            | Required | What it is for                                |
| ---------------- | :------: | --------------------------------------------- |
| `title`          |   Yes    | Title of the post                             |
| `description`    |   Yes    | Summary for the list, RSS and search engines  |
| `pubDate`        |   Yes    | Publication date                              |
| `updatedDate`    |    No    | Date of the last correction                   |
| `tags`           |    No    | Tags                                          |
| `draft`          |    No    | `true` hides it from the published site       |
| `translationKey` |    No    | Links the translations of the same post       |
| `cover`          |    No    | Cover, and preview image when sharing         |

If a required field is missing or one is misspelled, the site does not build and the error says which one.

## Text

```md
Text in **bold**, in _italics_, ~~struck through~~ and `inline code`.
```

Text in **bold**, in _italics_, ~~struck through~~ and `inline code`.

Leave a blank line to start another paragraph.

## Headings

The post title is already level 1, so the text starts at level 2:

```md
## Section

### Subsection
```

## Links

```md
[Astro documentation](https://docs.astro.build/en/)
[Another post on this blog](/en/posts/astro-islands/)
```

[Astro documentation](https://docs.astro.build/en/) and [another post on this blog](/en/posts/astro-islands/).

## Lists

```md
- One item
- Another item
  - A nested item

1. First step
2. Second step

- [x] Finished task
- [ ] Pending task
```

- One item
- Another item
  - A nested item

1. First step
2. Second step

- [x] Finished task
- [ ] Pending task

## Quotes

```md
> A quote can have **formatting** and several paragraphs.
```

> A quote can have **formatting** and several paragraphs.

## Code

Write the language after the three backticks to get syntax highlighting:

````md
```java
record Post(String title, LocalDate pubDate) {}
```
````

```java
record Post(String title, LocalDate pubDate) {
    boolean isPublished() {
        return !pubDate.isAfter(LocalDate.now());
    }
}
```

It works for almost any language, such as TypeScript, SQL or Bash:

```sql
SELECT title, pub_date
FROM posts
WHERE draft = false
ORDER BY pub_date DESC;
```

## Images

Keep the image next to the post. For that, the post goes in its own folder:

```text
posts/en/markdown-guide/
├── index.md
├── cover.png
└── flow.png
```

```md
![From a Markdown file to an HTML page](./flow.png)
```

![From a Markdown file to an HTML page](./flow.png)

The text in brackets describes the image to people who cannot see it. The site optimizes the file for you.

## YouTube videos

Paste the address of the video on a line of its own, with a blank line before and after:

```md
The first video ever uploaded to YouTube:

https://www.youtube.com/watch?v=jNQXAC9IVRw
```

The first video ever uploaded to YouTube:

https://www.youtube.com/watch?v=jNQXAC9IVRw

To start at another moment, add the time at the end: `&t=1m30s`. If you only want a link, write it with text: `[Watch the video](https://www.youtube.com/watch?v=jNQXAC9IVRw)`.

## Tables

```md
| Format   | Editable |   Size |
| -------- | :------: | -----: |
| Markdown |   Yes    |   2 KB |
| PDF      |    No    | 180 KB |
```

| Format   | Editable |   Size |
| -------- | :------: | -----: |
| Markdown |   Yes    |   2 KB |
| PDF      |    No    | 180 KB |

Colons align the column: `:---` to the left, `:---:` to the center and `---:` to the right.

## Footnotes

```md
Markdown was born in 2004.[^origin]

[^origin]: John Gruber created it, with help from Aaron Swartz.
```

Markdown was born in 2004.[^origin]

[^origin]: John Gruber created it, with help from Aaron Swartz.

## Collapsible content

When Markdown is not enough, you can use HTML:

```html
<details>
  <summary>Show the answer</summary>

  The text inside also accepts **Markdown**.
</details>
```

<details>
<summary>Show the answer</summary>

The text inside also accepts **Markdown**.

</details>

## Divider

Three dashes on their own line draw a horizontal line:

---

That is all you need to write any post on this blog. Copy this folder, rename it and start writing.

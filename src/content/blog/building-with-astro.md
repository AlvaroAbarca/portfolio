---
title: Building with Astro
description: Why content collections and a static-first approach make a portfolio-and-blog combo feel fast and maintainable.
pubDate: 2026-08-22
updatedDate: 2026-08-25
---

Astro’s content layer is a good fit when you want typed Markdown, predictable routes, and a site that ships as static HTML by default.

## Content collections

Each post lives as a Markdown file with a Zod-validated frontmatter schema. That means editors catch missing titles or bad dates before the build finishes — not after deploy.

```ts
const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      heroImage: z.optional(image()),
    }),
});
```

## What I like so far

1. **Zero JS by default** for content pages — great for a reading-focused blog.
2. **Typed entries** via `getCollection('blog')` and `CollectionEntry<'blog'>`.
3. **One design system** shared with the rest of the portfolio (warm neutrals, whisper borders, Notion Blue accents).

> Prefer a thin border and soft shadow over heavy chrome. The page should feel like paper, not glass.

If you are starting a personal site in 2026, Astro plus a small design token set is still a hard combination to beat.

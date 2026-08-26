# AI Agent Guidelines for Portfolio

## Project Overview

This is an Astro portfolio website built with TypeScript in strict mode. The site uses content collections for portfolio entries, supports dark/light themes, and is configured for static deployment with optional Cloudflare Workers support.

- **Framework**: Astro (see package.json for exact version)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v4 with semantic design tokens in `src/styles/global.css`
- **Package Manager**: pnpm (with bun.lock also present)
- **Deployment**: Static build (Cloudflare adapter available but commented out)

## Build/Lint/Test Commands

```bash
# Development
pnpm dev              # Start Astro dev server on localhost:4321

# Build & Type Check
pnpm build            # Run astro check then build for production

# Preview Production Build
pnpm preview          # Preview built site locally

# Direct Astro CLI
pnpm astro [command]  # Run any Astro CLI command directly
```

**Testing**: No test framework is currently configured. Do not add tests unless explicitly requested.

**Linting/Formatting**: No ESLint or Prettier is configured. Use existing code patterns as style reference.

## Project Structure

```
src/
├── components/       # Reusable Astro components
├── layouts/          # Page layouts (BaseLayout.astro)
├── pages/            # File-based routing (index, about, work, 404)
├── content/          # Astro Content Collections
│   └── work/         # Portfolio entries as Markdown files
└── styles/           # Global CSS + Tailwind theme tokens
```

## Code Style Guidelines

### TypeScript & Types

- Use `interface Props` for defining component props
- Type imports must use `import type` syntax
- All components must be strictly typed
- Use Astro's `getCollection()` with proper type generics: `getCollection<"work">`
- Content schemas defined with Zod in `src/content.config.ts`

```typescript
import type { HTMLAttributes } from 'astro/types';

interface Props {
  title: string;
  tagline?: string;
  align?: 'start' | 'center';
}

const { align = 'center', tagline, title } = Astro.props;
```

### Import Organization

Group imports in this order with single blank lines between groups:

1. **Framework imports** (`astro:content`, `astro/types`)
2. **Layout imports**
3. **Component imports**
4. **Utility imports**
5. **Type definitions**

Add descriptive comments above each group. Use relative paths for internal imports.

```typescript
---
// Framework imports
import { getCollection } from "astro:content";

// Layout imports
import BaseLayout from "../layouts/BaseLayout.astro";

// Component imports
import Hero from "../components/Hero.astro";
import Icon from "../components/Icon.astro";
---
```

### Astro Components

- Use fenced code blocks (`---`) for frontmatter
- Props destructuring with defaults in frontmatter
- Use `<slot />` for content injection
- Prefer Tailwind utility classes for styling; scoped `<style>` only when needed (e.g. custom elements)
- Use `class:list` directive for conditional classes

```astro
---
const { title, subtitle } = Astro.props;
---

<div class:list={['card', 'rounded-card', 'border', 'border-border', { featured }]}>
  <h1>{title}</h1>
  {subtitle && <p class="text-muted">{subtitle}</p>}
  <slot />
</div>
```

### CSS Styling (Notion-inspired design system)

Design tokens live in `src/styles/global.css` via Tailwind v4 `@theme inline` and CSS custom properties. See `DESIGN.md` for the full visual spec.

**Key tokens:**
- Surfaces: `bg-surface` (`#ffffff`), `bg-surface-alt` (`#f6f5f4`)
- Text: `text-ink` (near-black), `text-muted` (`#615d59`), `text-subtle` (`#a39e98`)
- Accent: `bg-accent` / `text-accent` (`#0075de` Notion Blue) — the only saturated core UI color
- Borders: `border-border` (`1px solid rgba(0,0,0,0.1)` whisper borders)
- Shadows: `shadow-card`, `shadow-deep` (multi-layer, opacity ≤ 0.05)
- Radii: `rounded-micro` (4px), `rounded-standard` (8px), `rounded-card` (12px), `rounded-pill`
- Typography: Inter (`font-sans`), weights 400/500/600/700
- Container: `max-w-content` (75rem / 1200px) with `mx-auto px-6`

**Dark theme:** Toggle adds `theme-dark` on `<html>`. Tailwind `dark:` variant is wired to `.theme-dark`. Semantic tokens (`--surface`, `--ink`, etc.) flip automatically.

**Principles:**
- Warm neutrals with yellow-brown undertones — never cold blue-grays
- Letter-spacing compresses at display sizes; normal at body
- Mobile-first; practical breakpoints `md` (768px) and `lg` (1024px)
- Prefer Tailwind utilities over scoped CSS and over legacy gray/accent purple tokens

```css
/* Tokens are defined once in global.css — consume via Tailwind: */
.card {
  /* Prefer: class="rounded-card border border-border bg-surface shadow-card" */
}
```

### Naming Conventions

- **Components**: PascalCase (`Hero.astro`, `ThemeToggle.astro`)
- **Props**: camelCase (`title`, `publishDate`)
- **Classes**: Tailwind utilities; custom classes kebab-case when needed
- **Functions**: camelCase (`isCurrentPage()`)
- **Constants**: SCREAMING_SNAKE_CASE for exports, camelCase for locals
- **Content files**: kebab-case Markdown (`project-name.md`)

### Error Handling

- Use Astro's built-in type checking: `astro check`
- Use Zod for runtime validation of content collections
- No try-catch needed for `getCollection()` (it's async but safe)
- Use Astro.redirect() for 404s in dynamic routes

```typescript
export async function getStaticPaths() {
  const work = await getCollection("work");
  return work.map((entry) => ({
    params: { slug: entry.slug },
    props: { entry },
  }));
}
```

## Content Collections

Portfolio entries use Astro Content Collections with Zod validation:

- Frontmatter must match schema in `src/content.config.ts`
- Required fields: `title`, `description`, `publishDate`, `tags`, `img`
- Optional fields: `img_alt`
- Images in `/public/assets/`
- Date format: `publishDate: 2019-10-02 00:00:00`

```yaml
---
title: Project Name
publishDate: 2019-10-02 00:00:00
img: /assets/project-image.jpg
description: Brief project description
tags:
  - Design
  - Development
---
```

## Accessibility & Performance

- Use semantic HTML (`<nav>`, `<header>`, `<main>`, `<footer>`)
- Include `aria-hidden="true"` on decorative icons
- Use `.sr-only` utility for screen-reader-only text
- Include `alt` text on all images
- Use `aria-current="page"` for active navigation links
- Focus rings: `2px solid` focus blue (`--focus` / `outline-focus`)

## Dark/Light Theme

- Theme toggled via `theme-dark` class on `<html>` element
- Semantic CSS custom properties flip in `:root` / `:root.theme-dark`
- Tailwind `@custom-variant dark` targets `.theme-dark`
- Preference persisted in `localStorage` (see `MainHead.astro`)

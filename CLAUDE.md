# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Development (runs typegen before starting)
npm run dev

# Build (runs typegen before building)
npm run build

# Lint
npm run lint

# Regenerate Sanity types manually
npm run typegen
```

There are no tests in this project.

## Architecture

This is a **Next.js 15 personal blog/portfolio site** backed by **Sanity CMS**.

### Routing

- `src/app/(frontend)/` — public-facing site: the one-page home, plus Blog list, Blog post and Resume pages
- `src/app/studio/` — embedded Sanity Studio at `/studio`
- `src/app/layout.tsx` — root layout (no Header/Footer)
- `src/app/(frontend)/layout.tsx` — frontend layout wrapping all public pages with `Header`, `Footer`, `ThemeProvider`, and `SanityLive`

### Data fetching

All content comes from Sanity. Pages read it with **`client.fetch()`** from `src/sanity/lib/client.ts` and `{ next: { revalidate: 60 } }`, so edits show within about a minute.

Don't use `sanityFetch()` from `src/sanity/lib/live.ts` for page content: in production it caches with no expiry, and only clears when a visitor's browser has the site open as the edit is published.

All GROQ queries are defined in `src/sanity/lib/queries.ts`.

### Sanity schema types

Defined in `src/sanity/schemaTypes/`: `post`, `author`, `category`, `blockContent`, `experience`.

Generated TypeScript types live in `src/sanity/types.ts` — **do not edit manually**; run `npm run typegen` to regenerate after schema changes.

### Key conventions

- **Design:** a board of flat, square tiles. Use the `board`, `tile`, `tile-ink`, `btn`, `box` and `meta` classes from `globals.css`; see `STYLEGUIDE.md`.
- **Fonts:** `Archivo` (class `font-sans`) and `JetBrains Mono` (class `font-mono`) loaded via `next/font/google`.
- **Dark mode:** `next-themes` with `attribute="class"`. Colors such as `bg-tile` and `text-fg` switch by themselves; use `dark:` only for the exceptions.
- **Animation:** GSAP, imported from `src/lib/gsap.ts`. Wrap it in `gsap.matchMedia()` with `MOTION_OK` so reduced motion is respected.
- **Site switches:** `src/lib/site.ts` picks the logo, shows or hides the Sanson Technologies tile, and lists case studies that stay off the homepage.
- **Images from Sanity:** Always use `urlFor()` from `src/sanity/lib/image.ts` to build image URLs. Photos in posts go through `src/components/SanityImage.tsx`, which lets Sanity do the sizing and compression.
- **Blog post body:** Rendered with `<PortableText>` using custom components from `src/sanity/portableTextComponents.tsx`.
- **Experience section:** Fetched from Sanity and rendered by `src/components/Experience.tsx`.

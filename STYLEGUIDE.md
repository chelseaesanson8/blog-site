# Blog Site Style Guide

The site is a board of flat, square tiles: three neutral tones and one orange. No rounded corners, shadows or gradients.

## Typography
- **Archivo** (`font-sans`): everything people read. Weights 400, 500 and 600.
- **JetBrains Mono** (`font-mono`, usually through `meta`): dates, categories, read times and tech stacks.
- Headings are semibold with tight tracking. Use `tile-title` for section headings.
- Blog post bodies use `prose` (`md:prose-lg`), set up in `tailwind.config.ts`.

## Colors
Defined as CSS variables in `src/app/globals.css`. Each one switches with the theme.

| Class | Light | Dark | Use |
| --- | --- | --- | --- |
| `bg-ground` | `#ffffff` | `#0b0b0c` | Page background |
| `bg-tile` | `#f1f1ef` | `#1b1b1d` | Tiles |
| `bg-ink` | `#141415` | `#eeede9` | Inverse tiles |
| `text-fg`, `text-fg-soft` | `#141415`, `#4b4b4f` | `#f2f1ee`, `#b9b8b6` | Text on ground and tiles |
| `text-on-ink`, `text-on-ink-soft` | `#f2f1ee`, `#bab9b6` | `#141415`, `#4b4b4f` | Text on inverse tiles |
| `border-line`, `border-ink-line` | `#cfcfcb`, `#3b3b3f` | `#3b3b3f`, `#c6c5c0` | Hairlines |
| `bg-brand`, `text-on-brand` | `#f0832a`, `#17110b` | same | The one accent |

Don't set body text in orange on a light tile; the contrast is too low.

## Layout
- `board`: 12-column grid, 10px gaps, 1300px maximum width.
- `tile`: full width by default. Set a span such as `md:col-span-6` or `lg:col-span-7`.
- `tile-ink`: add to a `tile` for the inverse version.

## Components
- `btn`, `btn-dark`: solid buttons.
- `text-link`: underlined link with a 44px tap target.
- `box`: boxed arrow that turns orange when its `group` is hovered.
- `Arrow`: the only arrow icon (`next`, `back`, `out`).

## Motion
- GSAP only, through `src/lib/gsap.ts`.
- Nothing moves when reduced motion is on, and content is never hidden while waiting for a script.

## Accessibility
- One `h1` per page and no skipped heading levels.
- Alt text on every image that carries meaning.
- Visible focus ring on everything that can be focused.
- Tap targets of at least 44px.

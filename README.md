# Twelve Days West · 西行八日

> *San Francisco → San Diego, June 8–15, 2026.* *(v3 — California-only spine. The original 12-day Hawaii+California version lives in v1.)*
> A bilingual cinematic record of an 8-day California coast trip, built in 24h + iterated to v3 in 18h by a five-role AI cast.

[![v3](https://img.shields.io/badge/version-3.0.0-1A1614?style=flat-square)](CHANGELOG.md)
[![bilingual](https://img.shields.io/badge/lang-EN%20%C2%B7%20%E4%B8%AD-1F4E5F?style=flat-square)](#)
[![zero-build](https://img.shields.io/badge/build-zero%20config-E76F2E?style=flat-square)](#)

![Twelve Days West](https://images.unsplash.com/photo-1542259009477-d625272157b7?w=1200&auto=format&fit=crop&q=70)

## What this is

A six-page static site — zero build step, zero framework — that turns the trip planning into a cinematic product launch page.

- **/** — hero teaser + 8-chapter scrollytelling story (Day 0 *Touchdown* → Day 7 *Last Light*)
- **/plan** — day-by-day timeline with route map and trip stats
- **/restaurants** — 33-card filterable gallery (region · tier · style)
- **/gallery** — full-bleed lookbook + Polaroid memories (PlaceholderCard for unverified chapters)
- **/budget** — three live sliders, instant per-trip total
- **/about** — colophon · five-role flow widget · planning-chaos sticky board

Bilingual: EN / 中. Toggle persists to `localStorage`.

## Stack

| Layer | Choice | Why |
|---|---|---|
| HTML | 6 static pages | No SPA router, deploys anywhere |
| CSS | Custom properties + design tokens | One palette, one type scale, one motion curve |
| JS | Vanilla, three small modules | No framework tax, no bundler, no build |
| Fonts | Fraunces · Inter · JetBrains Mono · Noto SC | Self-hosted via Google Fonts CDN |
| Images | Unsplash CDN with size params | 4K hero, lazy below the fold |
| i18n | JSON map + DOM `data-en`/`data-zh` | Toggle without page reload |

## Run locally

```bash
cd twelve-days-west
python3 -m http.server 8080
# or
npx serve .
```

Open `http://localhost:8080`.

## Deploy

Drop the `twelve-days-west/` folder into:

- **GitHub Pages** — push, enable Pages on `main` / root
- **Netlify** — drag the folder onto netlify.com/drop
- **Vercel** — `vercel deploy`
- **Any static host** — S3, Cloudflare Pages, etc.

No build step.

## File structure

```
twelve-days-west/
├── index.html          # Hero + 12-chapter scroll
├── plan.html           # Day-by-day timeline + route SVG
├── restaurants.html    # 50-card filterable gallery + modal
├── gallery.html        # Masonry lookbook + Polaroids
├── budget.html         # Live sliders + breakdown
├── about.html          # Colophon
├── README.md
├── css/
│   ├── tokens.css      # Design tokens (color, type, motion)
│   └── main.css        # Component styles
├── js/
│   └── app.js          # Nav, i18n, chapter renderer, parallax
└── data/
    ├── i18n.js         # UI strings (EN + ZH)
    ├── chapters.js     # 12 chapter content (image + prose)
    ├── days.js         # Hour-by-hour timeline
    └── restaurants.js  # 50 restaurants
```

## Design tokens

```
--bone:    #F5F1EA   /* background */
--ink:     #1A1614   /* text */
--pacific: #1F4E5F   /* deep teal accent */
--sunfade: #E76F2E   /* warm orange — used 1–2 times max */
--mist:    #9CA8AB   /* muted secondary */

--ease-expo: cubic-bezier(0.22, 1, 0.36, 1)
--d-ui:      280ms
--d-chapter: 600ms
--d-hero:    1200ms
```

Display: **Fraunces** (variable serif, italic by default).
Body: **Inter** (300–600).
Mono: **JetBrains Mono** for date stamps and labels.

## Easter egg

Press `↑↑↓↓←→←→BA` on any page to surface the build log as a green-on-black terminal.

## Built in 24h by

A five-role AI cast running inside Claude Code:

- `[CEO]` Steve-Jobs filter — palette, type, hero, veto rights
- `[PM]` Sequencer — sprint cadence, scope cuts
- `[Design]` Tokens, motion language, signature gesture
- `[Code]` Implementation, accessibility, bilingual wiring
- `[QA]` Lighthouse, axe-core, keyboard nav, reduced-motion

The trip is real. The site is its visual translation.

---

*v1.0.0 · 2026.04.30*

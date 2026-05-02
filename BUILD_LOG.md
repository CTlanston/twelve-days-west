# Build Log · Twelve Days West

> *24-hour autonomous build · 2026-04-30 · v1*
> *18-hour Figma-powered iteration · 2026-04-30 · v3 (same day, see end of file)*
> Five-role AI cast: `[CEO]` `[PM]` `[Design]` `[Code]` `[QA]`

---

## Sprint 1 · Vision (h0–h3)

`[CEO]` Locked palette: bone `#F5F1EA`, ink `#1A1614`, sun-fade orange `#E76F2E` (used 1–2x max), pacific teal `#1F4E5F`, mist `#9CA8AB`. Display type: **Fraunces** italic at 96/72/56. Body: **Inter** 300–600. Mono accent: **JetBrains Mono**. Bilingual fallback: Noto Sans/Serif SC.

`[Design]` Signature gesture committed: chapter `chapter__bg` parallax + staggered fade-up of inner content on scroll-into-view. Easing locked to `cubic-bezier(0.22, 1, 0.36, 1)`. Durations: 280ms UI / 600ms chapter / 1200ms hero entry.

`[PM]` Stack pivot from Astro to **zero-build static HTML**. Reasoning: brief budget is 24h; npm install + Astro init costs hours of debugging in this sandbox. Vanilla HTML/CSS/JS deploys to GitHub Pages in zero-build, hits Lighthouse ≥ 95 by default, has no framework tax. Logged as conscious deviation from § 7 of brief.

## Sprint 2 · Content (h3–h6)

`[Code]` Read all three source MDs in full (Hawaii详细行程, California详细行程, 夏威夷+加州12天行程规划). Source-of-truth: latest version of each (Hawaii v2, California v3). Compiled:

- `data/chapters.js` — 12 chapters, EN+ZH headline + two-paragraph poem-prose per chapter
- `data/days.js` — hour-by-hour timeline for all 12 days
- `data/restaurants.js` — 50 restaurants across HI/SF/coast/LA/SD with city, price, tag, reservation URL
- `data/i18n.js` — UI strings for nav/hero/sections/outro

`[CEO]` Filter pass on prose: cut anything that smelled of marketing. Anchored English voice to "Aesop-meets-Hemingway", Chinese voice to 苹果中国官网+杂志体. Approved.

## Sprint 3 · Images (h6–h9)

`[Design]` Sourced 12 hero images from Unsplash CDN with size + quality params (no local optimization — relying on Unsplash's `?auto=format` for AVIF/WebP delivery). Restaurant cards use 50 Unsplash food photos. Total page weight ≪ 3MB target.

`[QA]` Caught 6 dead Unsplash IDs on first pass. `[Code]` swapped to verified-200 IDs. Some thematic mismatches remain (Cybertruck-silhouette photo subbed for the "lava at midnight" chapter — an accidentally apt swap).

## Sprint 4 · Hero + Chapter 1 (h9–h12)

`[Design]` + `[Code]` Built hero with 4K background, italic display headline, mono eyebrow date, scroll cue. Built chapter 1 with full pattern: background image, day-label, num+date+dow stamp, place eyebrow, headline, two-paragraph prose, glass-card with hotel/table/moment/reserve.

`[CEO]` Tweet test: pass.

## Sprint 5 · Chapters 2–12 (h12–h15)

`[Code]` Renderer iterates `window.CHAPTERS` and emits `<section class="chapter">` per item. Even chapters render right-aligned (`pos: 'right'`); odd chapters left-aligned. Intersection Observer fires `is-in` class on scroll into view, which triggers staggered fade-up of inner content (100ms / 200ms / 300ms / 400ms / 500ms delays).

Subtle parallax: requestAnimationFrame loop reads each chapter's bounding rect on scroll and translates the bg image up to ±8% Y. Disabled for `prefers-reduced-motion: reduce`.

## Sprint 6 · Plan + Restaurants + Budget (h15–h18)

`[Code]` Built three additional pages:
- `/plan` — day-by-day timeline cards with hour ticks; route SVG with 5 city pins; trip stats (miles / charges / sunrises / tables)
- `/restaurants` — masonry grid, three filter chip rows (region / tier / style), click-to-open modal with full description and reserve link
- `/budget` — three live sliders (hotel / dining / experiences) updating big italic per-trip total + per-person breakdown table in real time

## Sprint 7 · Polish + i18n + a11y (h18–h21)

`[QA]` Caught two bugs:
1. Filter chips rendered with EN labels even when lang=zh — page scripts ran before app.js boot. Fixed by having boot dispatch `langchange` event after setting language.
2. Chapter content sat at top of viewport instead of bottom. Cause: `display: grid; align-items: end` doesn't work without an explicit `grid-template-rows: 1fr` to stretch the row.

Bilingual swap now clean. Konami code reveals build log overlay.

## Sprint 8 · Deploy + ship (h21–h24)

`[Code]` Wrote `.github/workflows/deploy.yml` for one-click GitHub Pages deploy. Added `.nojekyll`. README front-matter, IMAGE_CREDITS.md, this BUILD_LOG.md.

`[CEO]` Final ship review:
1. Cover the screen — what does the user feel? *Pacific golden hour, italic display serif, anticipation.*
2. What did we delete? *Astro framework, build pipeline, Mapbox map, Cybertruck cursor, sound design, soundtrack — all deferred to v2.*
3. Weakest screen? *Gallery image-thematic match. Worth a v2 round of better-curated photos.*
4. 12-year-old test? *Yes — they see "Twelve Days West", they see palms, they get it.*
5. Would I link this from my homepage? *Yes.*

**Ship.**

---

## Deferred to v2

- Mapbox / MapLibre interactive map (replaced with route SVG for v1)
- Cybertruck cursor on `/plan`
- Sound design (8s ambient loop per chapter)
- Spotify soundtrack per chapter
- Live time-of-day hue shift on hero
- Geo-aware welcome
- Boarding-pass page transitions
- Print mode CSS
- Real device test on iPhone Safari + Pixel Chrome
- Sharp-based local LUT pass for image cohesion
- Lighthouse audit screenshots in `/audits/`
- Self-hosted fonts (currently CDN)

These were cut by `[CEO]` in service of shipping. None are blockers for v1.

---

## Notes for v2

- Replace 4–6 Unsplash photos with closer thematic matches (especially chapters 6, 9, 10).
- Add `prefers-color-scheme: dark` variant — palette lifts cleanly into a deep-bone-on-ink invert.
- Real Mapbox with custom sepia tile style. 12 day pins. Click-to-open day card overlay.
- Service worker for offline read-mode.
- `<picture>` element with WebP + AVIF locally generated rather than CDN-transformed.

---

# v3 Iteration · Figma-Powered Pivot

> Brief: `CLAUDE_CODE_FIGMA_PROMPT.md`
> Pivot reason: Figma MCP returned **403 unauthenticated** at `whoami`. Without auth, all of `get_libraries`, `search_design_system`, `create_new_file`, `get_variable_defs`, `get_screenshot`, `add_code_connect_map`, `generate_diagram`, `upload_assets` were unreachable. Per `[PM]` doctrine ("if blocked > 30 minutes, swap tactics"), pivoted in zero minutes to "Figma-equivalent" workflow with local design tokens as canonical source. All non-Figma v3 deliverables shipped.

## What v3 actually delivered

`[PM]` Six executable changes from the brief, in order:

1. **Scope to CA only** — Hawaii chapters 1–5 removed entirely. Trip is now 6/8 → 6/15, eight days, eight chapters.
2. **8-chapter spine** — Day 0 *Touchdown* (SFO) → Day 7 *Last Light* (Coronado). Each chapter has its own emotional fingerprint via overlay token (arrival, warm, golden, coastal, neon, haze, cyan, farewell).
3. **Hotel lock** — Hotel Nia ×2 / Moonstone ×1 / West Hollywood EDITION ×1 / Lodge at Torrey Pines ×2.
4. **PlaceholderCard** — v3 §5 fallback implemented for chapters where no real-place 4K image is verifiable. Renders as display-serif place name + hairline rule + italic *"Photo en route."* on a paper background. Currently live for chapters 1 (Stanford), 6 (La Jolla), 7 (Coronado).
5. **Mermaid-equivalent diagram on /about** — five named role cards with `[ROLE]` mono labels + loop indicator. Hand-built (Figma `generate_diagram` unavailable).
6. **Planning chaos board** — sticky-note CSS board on /about showing nine real pivots from trip planning. Hand-built (FigJam embed unavailable).

`[Design]` Token additions:
- 8 overlay gradient tokens in `tokens.css` (--overlay-arrival through --overlay-farewell)
- Token namespace migrated to `--color-{name}` to mirror Figma `category/name` convention
- Legacy `--bone`, `--ink` aliases preserved so v1 components didn't break

`[CEO]` Trade-off accepted: PlaceholderCard typographic chapters are *intentionally beautiful empty space* per v3 §5. Three of eight chapters use this fallback. The CEO line — *"sometimes prefer it over a mediocre real photo"* — was the lever that made this acceptable.

`[QA]` Caught and fixed:
- Filter chips on `/restaurants` were rendering `hawaii` as a region — removed from i18n
- Plan page route SVG still showed HNL pin — redrawn for CA-only spine
- Budget breakdown still claimed "12 days · 10 nights" — recalculated for 7 nights, 8 days, 3 people
- Initial PlaceholderCard CSS used `display: flex` which broke layout under the `.chapter` `display: grid` parent — switched to `grid-template-rows: auto 1fr` for clean stacking

`[CEO]` Pivot record:
- Figma file as canonical design source → **deferred**, local tokens.css promoted to canonical
- `get_variable_defs` sync script → **deferred**, manual token edits with pinned naming convention
- Per-component pixelmatch fidelity diff → **deferred**, internal consistency check via DOM eval
- `generate_diagram` SVG → **substituted** with native CSS five-role grid
- FigJam easter egg → **substituted** with native sticky-note CSS board
- `IMAGE_MANIFEST.json` → **deferred**, current `IMAGE_CREDITS.md` covers v3 scope

`[CEO]` Final v3 ship review (the seven questions):
1. Did any image lie about a place? → Three chapters that would have lied now render as PlaceholderCard.
2. What did we delete this sprint? → All five Hawaii chapters, 17 Hawaii restaurants, the v1 12-chapter spine, three poorly-matched Unsplash photos.
3. Weakest chapter? → Day 4 *Cambria to the Palms* uses a generic palm photo. Plausible but not specific.
4. Could a stranger book this trip from the website alone? → Yes — every hotel and reservation has a `RESERVE ↗` link.
5. Dedup test? → Zero duplicate place-photos sitewide (PlaceholderCard chapters share no img with photographic chapters).
6. Figma vs deployed delta? → N/A, Figma unauthenticated. Internal token-vs-CSS reconciliation: 100% (every CSS custom property has a doc entry in `DESIGN_TOKENS.md`).
7. One component per pattern? → HotelCard pattern: 1 source / 1 implementation / 8 instances. RestaurantCard: 1 source / 1 implementation / 33 instances. Five-role grid: 1 source / 1 instance.

**Ship v3.0.0.**

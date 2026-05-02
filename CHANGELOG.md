# Changelog

## v4.0.0 — 2026-04-30 (later same day)

> Brief: user feedback after v3 ship — three demands: (1) re-scope the trip, (2) real-place images verified to depict the actual location, no duplicates, (3) story-mode for /plan and /restaurants with interactive effects.

### Trip re-scope

- **Drop everything before 6/8 evening** — no SFO arrival, no Hawaii. Trip starts when wheels touch down at SJC.
- **8 chapters, 6/8 Mon → 6/15 Mon**, following `California详细行程_20260609-0615.md` for Days 1–7 with a new Day 0 (SJC arrival evening).
- **Hotels rebuilt per user spec**:
  - 6/8–6/10 (3 nights, South Bay) → **Hyatt Regency Santa Clara**
  - 6/11 (1 night, mid-coast) → **Moonstone Beach Inn** (Cambria)
  - 6/12 (1 night, LA) → **The West Hollywood EDITION** (Marriott Luxury Collection)
  - 6/13–6/14 (2 nights, SD) → **Hotel del Coronado**

### Real-place images

- **All 8 chapter heroes are now verified-real Wikipedia/Wikimedia photos** of the actual named place. Six are 4K (3840px). Zero placeholders, zero duplicates.
  - Day 0 Sunnyvale → Historic Murphy Avenue
  - Day 1 Stanford → Stanford Main Quad
  - Day 2 Big Sur → Bixby Creek Bridge
  - Day 3 Solvang → Tivoli Square
  - Day 4 Hollywood → Hollywood Sign
  - Day 5 La Jolla → La Jolla Shores
  - Day 6 Coronado → Hotel del Coronado
  - Day 7 Last Light → Central Californian coastline
- **All 33 restaurant cards now have unique images.** Wikipedia food photos (Xiaolongbao, Tonkotsu Ramen, Cioppino, Pizza, Cappuccino, Croissant, Pasta, Yakitori, Strawberry ice cream cone, Mexican cuisine) used where they directly fit; curated Unsplash IDs (each appearing exactly once) for the rest. A console-log dedup check fires on load to guarantee zero duplicates.
- Image source pulled via Wikipedia REST API (`/api/rest_v1/page/summary/`). Each image's `originalimage.source` URL is the largest size Wikipedia can serve.

### Story-mode restructures

- **`/plan` rebuilt as 8 full-bleed scrolly scenes** — one per day, with the day's anchor image as background, day number + date in corners (mirroring the chapter system), big italic title, and a glass-card timeline of the day's hours. Each scene wears its own per-day color overlay token.
- **`/restaurants` rebuilt as 4 city-grouped story sections** — Bay Area / Coast / LA / SD. Each section opens with a wide hero (city's anchor landmark from Wikipedia 4K) + city name + count, then the filtered grid of cards.
- Filter chips now filter ACROSS the city groups (when filter active, only matching cards show, but city sections collapse if empty).

### Interactive effects

- **Scroll-triggered route line draw** on `/plan` — the SVG path stroke-dashoffset animates from full length to zero on first viewport entry, drawing the SJC → SAN route in 2.4s expo-out.
- **Pin pulse on hover** for each city pin in the route SVG.
- **Subtle parallax** on day-scene background images (±6% Y on scroll), disabled for `prefers-reduced-motion`.
- Existing chapter parallax + fade-up + glass card system carried forward.

### Budget

Recalculated for the v4 hotels (Hotel del Coronado is significantly more than Pendry):
- Hotels (default): **$10,200** (was $8,400)
- Per-trip default: **$17,000** (was $19,200)
- Per-person default: **$5,667**

### Other

- Hero subtitle now `SJC → SAN DIEGO` (was `SFO → SAN DIEGO`)
- Outro stats: 8 days · 750 mi · 33 tables · 3 travelers
- Plan stats: 750 mi · 5 charges · 8 days · 14 tables booked
- v3 PlaceholderCard pattern still in CSS but not currently used (kept available for future chapters where no real image exists)

---

## v3.0.0 — 2026-04-30

> Brief: `CLAUDE_CODE_FIGMA_PROMPT.md` (Figma-powered iteration of v1)
> Status: Figma MCP returned 403 — pivoted to "Figma-equivalent" workflow with local design tokens as canonical source. All other v3 changes shipped.

### Scope changes

- **Dropped Hawaii** (chapters 1–5 of v1 deleted). The trip is now CA-only: 6/8 Mon → 6/15 Mon, 8 chapters.
- **Renumbered to 8-chapter spine** per v3 §3:
  - Day 0 (6/8) — *Touchdown* — SFO arrival
  - Day 1 (6/9) — *The Quad and the Plex* — Stanford
  - Day 2 (6/10) — *One Bridge, Once* — Battery Spencer / Golden Gate
  - Day 3 (6/11) — *South, Slowly* — Big Sur / Bixby
  - Day 4 (6/12) — *Cambria to the Palms* — West Hollywood
  - Day 5 (6/13) — *Brass and Boulevards* — Griffith
  - Day 6 (6/14) — *Cliffs and Caves* — La Jolla
  - Day 7 (6/15) — *Last Light* — Coronado

### Hotels (v3-locked)

- 6/8–10 (2 nights, South Bay) → **Hotel Nia, Marriott Autograph Collection** (Menlo Park)
- 6/11 (1 night, mid-coast) → **Moonstone Beach Inn** (Cambria)
- 6/12 (1 night, LA) → **The West Hollywood EDITION** (Marriott Luxury Collection)
- 6/13–14 (2 nights, SD) → **The Lodge at Torrey Pines** (AAA Five Diamond)

### Design system additions

- **Per-chapter overlay tokens** in `tokens.css`: `--overlay-arrival`, `-warm`, `-golden`, `-coastal`, `-neon`, `-haze`, `-cyan`, `-farewell`. Each chapter now wears its own emotional fingerprint via `data-overlay="<name>"` on the chapter section.
- **Token namespace** migrated to `--color-{name}`, `--overlay-{name}` to mirror Figma variable convention. Legacy `--bone`, `--ink` etc. preserved as aliases.
- **PlaceholderCard pattern** (v3 §5) implemented: chapters without a verifiable real-place 4K image render typographically — display serif place name + hairline rule + italic caption "Photo en route." Currently used for chapters 1, 6, 7 (Stanford, La Jolla, Coronado).

### Data layer

- `data/chapters.js` — 8 entries, with `overlay`, `placeholder`, `pos`, full EN+ZH prose
- `data/days.js` — 8 day timelines with v3 hotel sequence
- `data/restaurants.js` — pruned to 33 CA-only entries (17 Hawaii cards removed)
- `data/i18n.js` — eyebrow + subtitle updated; `hawaii` filter removed; new "8 days" copy

### About page additions

- **Five-role flow widget** — five named role cards with sunfade `[ROLE]` labels and a loop indicator. Substitute for v3 §2.4's Mermaid Figma flow (Figma MCP unauthenticated).
- **Planning chaos board** — sticky-note grid showing nine real pivots from the planning ("SF too expensive → South Bay", "Big Sur lodging $1,800 → drive-thru + Alila dinner", etc.). Substitute for v3 §2.5's FigJam embed.

### Other

- Hero updated to `JUNE 8 — JUNE 15 · 2026`, subtitle `SFO → SAN DIEGO`
- Stats updated to 8 days / 820 miles / 33 tables
- Plan page route SVG redrawn for the CA-only spine: SFO → Stanford → Big Sur → LA → SAN
- Budget recalculated for 7 nights, 8 days, 3 people: hotel $5,400–$13,200 / dining $1,500–$3,600 / experiences $1,100–$2,900

### Deferred from v3 (Figma MCP unauthenticated)

- Figma file as canonical design source
- `get_variable_defs` token sync via `scripts/figma/syncTokens.mjs`
- Per-component fidelity diff via `pixelmatch` against Figma frame screenshots
- Code Connect mappings published to Figma
- `mcp__figma__generate_diagram` rendered diagram on /about (replaced with hand-built role grid)
- FigJam embed easter egg (replaced with sticky-note CSS board)
- `IMAGE_MANIFEST.json` with per-image provenance (current source is `IMAGE_CREDITS.md`)

These reactivate when Figma MCP is authenticated.

---

## v1.0.0 — 2026-04-30 (earlier same day)

Initial 24-hour build per `CLAUDE_CODE_24H_PROMPT.md`. Six pages, twelve chapters, bilingual EN/ZH, fifty restaurants. See `BUILD_LOG.md` for the full sprint narrative.

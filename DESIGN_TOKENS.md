# Design Tokens · Twelve Days West

## Color

| Token | Value | Use |
|---|---|---|
| `--bone` | `#F5F1EA` | Page background |
| `--bone-warm` | `#EDE6DA` | Card background warm tint |
| `--paper` | `#FAF7F1` | Cards / modals |
| `--ink` | `#1A1614` | All body text on bone |
| `--ink-soft` | `#2B2622` | Secondary text |
| `--pacific` | `#1F4E5F` | Numerical accent (budget, stats) |
| `--pacific-deep` | `#143542` | Pressed states |
| `--sunfade` | `#E76F2E` | Selection, single accent (used 1–2x per page max) |
| `--sunfade-soft` | `#F2A672` | Hover state for sunfade |
| `--mist` | `#9CA8AB` | Mono labels, muted secondary text |

## Typography

```
display:    Fraunces variable, italic-by-default, 300–500 weight
body:       Inter, 300–600 weight
mono:       JetBrains Mono, 400–500 weight, 0.04em letter-spacing UPPERCASE
zh sans:    Noto Sans SC
zh serif:   Noto Serif SC
```

| Scale | clamp() | Use |
|---|---|---|
| display-xl | `clamp(4rem, 12vw, 9rem)` | Hero headline |
| display-lg | `clamp(3rem, 8vw, 6rem)` | Chapter day-label |
| display | `clamp(2.25rem, 5vw, 3.75rem)` | Section titles |
| headline | `clamp(1.75rem, 3.5vw, 2.5rem)` | Sub-titles |
| body-lg | `1.125rem` | Section subhead, prose |
| body | `1rem` | Standard text |
| caption | `0.875rem` | Card body |
| mono | `0.8125rem` | Labels (always UPPERCASE) |

## Motion

| Token | Value | Use |
|---|---|---|
| `--ease-expo` | `cubic-bezier(0.22, 1, 0.36, 1)` | Default for everything |
| `--ease-power` | `cubic-bezier(0.65, 0, 0.35, 1)` | Sharp interaction snaps |
| `--d-ui` | `280ms` | Hover / click state changes |
| `--d-chapter` | `600ms` | Chapter enter / exit |
| `--d-hero` | `1200ms` | Hero entry sequence |

**Signature gesture:** chapter background image parallaxes at ±8% on scroll while inner content fades up (28px Y, opacity 0→1) with 100ms staggered children delays. Disabled for `prefers-reduced-motion: reduce`.

## Spacing rhythm

```
--space-xs: 0.5rem   //  8
--space-sm: 1rem     // 16
--space-md: 1.5rem   // 24
--space-lg: 2.5rem   // 40
--space-xl: 4rem     // 64
--space-2xl: 6rem    // 96

--gutter: clamp(1.25rem, 4vw, 3rem)   // page edges
--max-w:  1440px                       // content max width
```

## Layering

- z-index: 80 — fixed nav
- z-index: 100 — modals
- chapter content uses CSS `isolation: isolate` to keep parallax bg contained
- chapter__inner is `z-index: 2` to stay above chapter__bg + ::after gradient

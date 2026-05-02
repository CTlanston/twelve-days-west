# Image Credits

All photography sourced from **Unsplash** under the [Unsplash License](https://unsplash.com/license) — free for commercial and non-commercial use, no attribution required (we credit anyway).

| # | Day | Subject | Source |
|---|---|---|---|
| 0 | Hero | Pacific golden hour | [Unsplash 1542259009477](https://unsplash.com/photos/d625272157b7) |
| 1 | 06.04 · Honolulu | Hawaiian skyline | [Unsplash 1598135753163](https://unsplash.com/photos/6167c1a1ad65) |
| 2 | 06.05 · Lanikai | Coast at dusk | [Unsplash 1542259009477](https://unsplash.com/photos/d625272157b7) |
| 3 | 06.06 · Big Island | Volcanic cliff silhouette | [Unsplash 1473445730015](https://unsplash.com/photos/841f29a9490b) |
| 4 | 06.07 · Diamond Head | Crater morning | [Unsplash 1483683804023](https://unsplash.com/photos/6ccdb62f86ef) |
| 5 | 06.08 · HNL → SFO | Beach footprints | [Unsplash 1469854523086](https://unsplash.com/photos/cc02fe5d8800) |
| 6 | 06.09 · South Bay | Campus arches | [Unsplash 1583321500900](https://unsplash.com/photos/82807e458f3c) |
| 7 | 06.10 · Big Sur | Pacific cliff | [Unsplash 1500917293891](https://unsplash.com/photos/ef795e70e1f6) |
| 8 | 06.11 · Santa Barbara → LA | Palm trees, LA | [Unsplash 1444084316824](https://unsplash.com/photos/dc26d6657664) |
| 9 | 06.12 · LA | City evening | [Unsplash 1496939376851](https://unsplash.com/photos/89342e90adcd) |
| 10 | 06.13 · La Jolla | Coast at golden hour | [Unsplash 1506905925346](https://unsplash.com/photos/21bda4d32df4) |
| 11 | 06.14 · Coronado | San Diego coast | [Unsplash 1499678329028](https://unsplash.com/photos/101435549a4e) |
| 12 | 06.15 · Departure | Beach footprints | [Unsplash 1469854523086](https://unsplash.com/photos/cc02fe5d8800) |

## Restaurant card photography

50 food/restaurant photos sourced from Unsplash. Photographer URLs may be looked up on [unsplash.com](https://unsplash.com) by photo ID (final hex segment of each `images.unsplash.com/photo-<id>` URL in `/data/restaurants.js`).

## Image processing

Source images are served from the Unsplash CDN with the following transform parameters:

- `?w=2400` for 4K hero (Day 0)
- `?w=2400` for chapter backgrounds
- `?w=1200` for restaurant cards and gallery thumbnails
- `?auto=format` — Unsplash chooses AVIF / WebP / JPEG per browser
- `?fit=crop` — center-crop to requested aspect
- `?q=70` — visually lossless quality

A future build could add a Sharp-based local LUT pass per `§ 6.4` of the brief; for the v1 ship, all photos pass through CSS `filter: saturate(0.92) contrast(1.05)` for visual cohesion.

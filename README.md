# Valtier

Valtier is a fictional contemporary mechanical watchmaker. The storefront pairs collection discovery with individual product pages and an annotated guide to the watch.

## Review locally

Use Node.js 22.13 or later and npm. From the repository root, run:

```sh
npm ci
npm run dev
```

Open the [storefront](http://localhost:3000/). Use **Discover Contour** to visit the collection, open a watch to inspect its three views, or save a finish and reopen it from the wishlist. Search accepts a collection name or dial colour. From a product page, add the selected finish to the local bag preview. It holds one watch per finish and persists after reload. Checkout is planned for a later phase.

Browse [Timepieces](http://localhost:3000/timepieces) or [Contour](http://localhost:3000/collections/contour). Select a dial colour, type a search, or sort by name. The URL follows the view, including on reload and browser history navigation. Try [blue dials](http://localhost:3000/timepieces?q=blue).

Open [Contour Ivory](http://localhost:3000/timepieces/contour-ivory), switch dial colours, and select a thumbnail. Open the fullscreen gallery to zoom and pan. Visit [Craftsmanship](http://localhost:3000/craftsmanship) to explore six studies using the numbered points or their text labels.

The [design system](http://localhost:3000/design-system) remains available for typography, colour, spacing and component review.

### Visual review

| Phase 5 page  | Desktop                                                   | Tablet                                                  | Mobile                                                  |
| ------------- | --------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------- |
| Contour Ivory | [1440 px](docs/review/phase-5/product-desktop.webp)       | [820 px](docs/review/phase-5/product-tablet.webp)       | [390 px](docs/review/phase-5/product-mobile.webp)       |
| Craftsmanship | [1440 px](docs/review/phase-5/craftsmanship-desktop.webp) | [820 px](docs/review/phase-5/craftsmanship-tablet.webp) | [390 px](docs/review/phase-5/craftsmanship-mobile.webp) |

Additional interaction captures show the [fullscreen dial gallery](docs/review/phase-5/gallery-desktop.webp) and the [mobile purchase bar](docs/review/phase-5/purchase-mobile.webp).

Historical Phase 3 homepage captures are available for [desktop](docs/review/phase-3/home-desktop.webp), [tablet](docs/review/phase-3/home-tablet.webp) and [mobile](docs/review/phase-3/home-mobile.webp).

| Phase 4 page | Desktop                                                | Tablet                                               | Mobile                                               |
| ------------ | ------------------------------------------------------ | ---------------------------------------------------- | ---------------------------------------------------- |
| Timepieces   | [1440 px](docs/review/phase-4/timepieces-desktop.webp) | [820 px](docs/review/phase-4/timepieces-tablet.webp) | [390 px](docs/review/phase-4/timepieces-mobile.webp) |
| Contour      | [1440 px](docs/review/phase-4/contour-desktop.webp)    | [820 px](docs/review/phase-4/contour-tablet.webp)    | [390 px](docs/review/phase-4/contour-mobile.webp)    |

## Validate

```sh
npx playwright install chromium
npm run check
```

The check runs Prettier, ESLint, strict type checking, Vitest, the production build and Playwright. Browser tests start a production server on loopback port 3117. Run `npm run format` to apply formatting. After a build, `npm run start` serves the production preview.

## Project notes

- [Vision and storefront scope](docs/vision.md)
- [UI, accessibility and interaction standards](docs/ui-standards.md)
- [Architecture and data ownership](docs/architecture.md)
- [Development roadmap](docs/roadmap.md)
- [Visual asset and photography brief](docs/visual-assets.md)

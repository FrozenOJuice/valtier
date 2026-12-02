# Valtier

Valtier is a fictional contemporary mechanical watchmaker. Phase 4 adds catalogue and collection discovery.

## Review locally

Use Node.js 22.13 or later and npm. From the repository root, run:

```sh
npm ci
npm run dev
```

Open the [storefront](http://localhost:3000/). Use **Discover Contour** to visit the collection, open a watch to inspect its three views, or save a finish and reopen it from the wishlist. Search accepts a collection name or dial colour. Navigation leads to the material notes, journal and brand story. Purchasing is planned for a later phase.

Browse [Timepieces](http://localhost:3000/timepieces) or [Contour](http://localhost:3000/collections/contour). Select a dial colour, type a search, or sort by name. The URL follows the view, including on reload and browser history navigation. Try [blue dials](http://localhost:3000/timepieces?q=blue).

The [design system](http://localhost:3000/design-system) remains available for typography, colour, spacing and component review.

### Visual review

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

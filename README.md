# Valtier

Valtier is a fictional contemporary mechanical watchmaker. Phase 3 introduces the Contour homepage and global navigation.

## Review locally

Use Node.js 22.13 or later and npm. From the repository root, run:

```sh
npm ci
npm run dev
```

Open the [storefront](http://localhost:3000/). Use **Discover Contour** to compare dials, open a watch to inspect its three views, or save a finish and reopen it from the wishlist. Search accepts a collection name or dial colour. Navigation leads to the material notes, journal and brand story. Purchasing is planned for a later phase.

The [design system](http://localhost:3000/design-system) remains available for typography, colour, spacing and component review.

### Visual review

Full-page Chromium captures are available for [desktop](docs/review/phase-3/home-desktop.webp), [tablet](docs/review/phase-3/home-tablet.webp) and [mobile](docs/review/phase-3/home-mobile.webp).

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

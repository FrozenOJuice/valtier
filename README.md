# Valtier

Valtier is a fictional contemporary mechanical watchmaker. Explore the Contour collection, inspect its construction and complete a simulated guest order in Canadian dollars.

See the [Phase 8C engineering audit and measurements](docs/review/engineering-quality.md) and the [Phase 8A storefront walkthrough and screenshots](docs/review/final-audit.md). The [Phase 8B photography checklist](docs/visual-assets.md#prioritized-production-checklist) remains open.

## Review locally

Use Node.js 22.13 or later and npm. From the repository root, run:

```sh
npm ci
npm run dev
```

Open the [storefront](http://localhost:3000/). Use **Discover Contour** to visit the collection, open a watch to inspect its three views, or save a finish and reopen it from the wishlist. Search accepts a collection name or dial colour. From a product page, add the selected finish to the bag. The header shows total quantity. The preview links to the full bag and checkout.

Browse [Timepieces](http://localhost:3000/timepieces) or [Contour](http://localhost:3000/collections/contour). Select a dial colour, type a search, or sort by name. The URL follows the view, including on reload and browser history navigation. Try [blue dials](http://localhost:3000/timepieces?q=blue).

Open [Contour Ivory](http://localhost:3000/timepieces/contour-ivory), switch dial colours, and select a thumbnail. Open the fullscreen gallery to zoom and pan. Visit [Craftsmanship](http://localhost:3000/craftsmanship) to explore six studies using the numbered points or their text labels.

Open the [shopping bag](http://localhost:3000/bag) to change quantities or move a finish to the [wishlist](http://localhost:3000/wishlist). Bag and wishlist selections survive reloads. At [checkout](http://localhost:3000/checkout), use fictional details such as Avery Sample, `avery@example.test`, 24 Sample Lane, Calgary, AB, T2P 1A1. Choose a delivery method, select demo payment and review the total before placing the order. Reloading an unfinished checkout clears its contact and address fields.

The demo includes standard Canadian delivery or CAD $25 express delivery. A fictional flat 5% tax applies to merchandise plus delivery, rounded to the nearest cent. One Contour with standard delivery totals CAD $3,622.50. The confirmation displays a fictional reference. Contact and shipping details stay in form memory. Payment uses a fixed demo method with no credential fields.

Read [Our Story](http://localhost:3000/our-story) for the design intention behind Contour. The [Journal](http://localhost:3000/journal) collects four essays on the silhouette, dial, movement and bracelet. Each essay leads to two related readings and a featured finish. On the [craftsmanship guide](http://localhost:3000/craftsmanship), selecting a study also selects a relevant essay.

The [design system](http://localhost:3000/design-system) remains available for typography, colour, spacing and component review.

### Visual review

| Phase 7 page                      | Desktop · 1440 px                                         | Tablet · 820 px                                         | Mobile · 390 px                                         |
| --------------------------------- | --------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------- |
| Our Story                         | [Desktop](docs/review/phase-7/story-desktop.webp)         | [Tablet](docs/review/phase-7/story-tablet.webp)         | [Mobile](docs/review/phase-7/story-mobile.webp)         |
| Journal                           | [Desktop](docs/review/phase-7/journal-desktop.webp)       | [Tablet](docs/review/phase-7/journal-tablet.webp)       | [Mobile](docs/review/phase-7/journal-mobile.webp)       |
| The design of Contour             | [Desktop](docs/review/phase-7/design-desktop.webp)        | [Tablet](docs/review/phase-7/design-tablet.webp)        | [Mobile](docs/review/phase-7/design-mobile.webp)        |
| The art of dial finishing         | [Desktop](docs/review/phase-7/dial-desktop.webp)          | [Tablet](docs/review/phase-7/dial-tablet.webp)          | [Mobile](docs/review/phase-7/dial-mobile.webp)          |
| Understanding automatic movements | [Desktop](docs/review/phase-7/movement-desktop.webp)      | [Tablet](docs/review/phase-7/movement-tablet.webp)      | [Mobile](docs/review/phase-7/movement-mobile.webp)      |
| The integrated bracelet           | [Desktop](docs/review/phase-7/bracelet-desktop.webp)      | [Tablet](docs/review/phase-7/bracelet-tablet.webp)      | [Mobile](docs/review/phase-7/bracelet-mobile.webp)      |
| Craftsmanship                     | [Desktop](docs/review/phase-7/craftsmanship-desktop.webp) | [Tablet](docs/review/phase-7/craftsmanship-tablet.webp) | [Mobile](docs/review/phase-7/craftsmanship-mobile.webp) |

| Phase 6 page | Desktop · 1440 px                                        | Tablet · 820 px                                        | Mobile · 390 px                                        |
| ------------ | -------------------------------------------------------- | ------------------------------------------------------ | ------------------------------------------------------ |
| Shopping bag | [Desktop](docs/review/phase-6/bag-desktop.webp)          | [Tablet](docs/review/phase-6/bag-tablet.webp)          | [Mobile](docs/review/phase-6/bag-mobile.webp)          |
| Wishlist     | [Desktop](docs/review/phase-6/wishlist-desktop.webp)     | [Tablet](docs/review/phase-6/wishlist-tablet.webp)     | [Mobile](docs/review/phase-6/wishlist-mobile.webp)     |
| Order review | [Desktop](docs/review/phase-6/review-desktop.webp)       | [Tablet](docs/review/phase-6/review-tablet.webp)       | [Mobile](docs/review/phase-6/review-mobile.webp)       |
| Confirmation | [Desktop](docs/review/phase-6/confirmation-desktop.webp) | [Tablet](docs/review/phase-6/confirmation-tablet.webp) | [Mobile](docs/review/phase-6/confirmation-mobile.webp) |

The [shipping address capture](docs/review/phase-6/address-tablet.webp) shows the tablet form and order summary together.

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

## Production configuration

Set `SITE_URL` to the canonical HTTPS origin for the public build and server. Leave it unset for private previews. The configured build publishes absolute canonicals, share images, `/sitemap.xml` and `/robots.txt`. A preview opts out of indexing. See [.env.example](.env.example).

Use a Next.js Node server or compatible host with the image optimizer and Sharp available. Preserve cache keys for responsive image width, quality and negotiated format. Replace a photograph under a new filename while keeping its semantic asset ID stable. The [engineering audit](docs/review/engineering-quality.md) includes cache behaviour, security headers and the repeatable Lighthouse procedure.

For additional browser coverage, install Firefox and WebKit with `npx playwright install firefox webkit`, build the project, then run `npm run test:cross-browser`. The default `npm run check` includes desktop and mobile Chromium.

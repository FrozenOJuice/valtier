# Valtier

Valtier is a frontend portfolio project for a fictional luxury watchmaker. The storefront pairs six textured steel Bloom watches with five openworked Aperture editions. Visitors can compare all eleven, inspect their construction, read the Journal and complete a simulated Canadian guest order. The watch imagery is AI-generated. Checkout uses fictional details and a demo payment method.

![Valtier’s Arrival wordmark above the Explore collections control](docs/portfolio/screenshots/arrival-desktop.webp)

[Current portfolio collection](docs/portfolio/release-collection/) · [Portfolio case study](docs/portfolio/case-study.md) · [Final acceptance audit](docs/review/final-acceptance.md) · [Deployment and rollback](docs/deployment.md)

## Inside the storefront

- **Arrival and Bloom.** Scroll from the typography-led opening into Bloom’s six-watch radial. Select a watch to rotate the arrangement into a three-watch preview, or choose an adjacent finish. [Bloom exhibition](docs/portfolio/screenshots/bloom-desktop.webp)
- **Aperture.** Move between five editions and three photographs through an optical ring. The selected finish and view survive a trip to the product page and back. [Aperture exhibition](docs/portfolio/screenshots/aperture-desktop.webp)
- **Watches.** One catalogue combines collection filters, material and finish search, sorting and product inspection. A contextual breadcrumb restores the originating query, scroll position and card focus after inspection. [Catalogue](docs/portfolio/screenshots/watches-desktop.webp) · [Phone product](docs/portfolio/screenshots/nocturne-phone.webp)
- **Craftsmanship and Journal.** The photographic viewer shifts its point of magnification between labelled details. Five essays connect those studies to the watches and their design. [Construction viewer](docs/portfolio/screenshots/craftsmanship-tablet.webp) · [Journal](docs/portfolio/screenshots/journal-tablet.webp)
- **Shopping.** Wishlist and bag selections persist locally and synchronize across tabs. Checkout keeps contact and shipping details in memory and shows a refreshable receipt with an invented reference. [Order review](docs/portfolio/screenshots/order-review-phone.webp) · [Receipt](docs/portfolio/screenshots/receipt-phone.webp)

## Architecture and verification

Next.js App Router and strict TypeScript render the editorial and product routes from local records. Inter, Instrument Serif, Tailwind CSS and route styles define the visual system. Responsive Next Image sources share intrinsic dimensions and focal points. Client components handle galleries, catalogue history, the native search dialog and reduced-motion-aware transitions.

The collection registry drives shared product pages, browsing, search, saved selections and metadata. A new collection can use the standard editorial presentation. Bloom and Aperture opt into their own exhibitions. Historical Midnight and Graphite remain resolvable for saved selections. [Adding a collection](docs/architecture.md#adding-a-collection)

Zustand holds selections, React Hook Form and Zod validate guest checkout, and integer-cent calculations share the same pricing across bag, review and receipt. Vitest tests model and asset integrity. Playwright exercises real browser navigation, axe checks and the complete shopping journey, including verification that guest details stay out of requests and browser storage. The acceptance report records current production-build Lighthouse measurements, tested browser engines and release requirements. [Final acceptance results](docs/review/final-acceptance.md)

The latest paired mobile Lighthouse retest recorded a median of 98 for Watches and 99 for checkout. The earlier acceptance survey measured 100 for Home. Run details, browser coverage and remaining release checks are documented with the portfolio collection. [Latest acceptance results](docs/portfolio/release-collection/acceptance.md)

## Run locally

Use Node.js 26.x and npm.

```sh
npm ci
npm run dev
```

Open the [storefront](http://localhost:3000/) or [local design system](http://localhost:3000/design-system). To try the mixed order from acceptance testing, add two Bloom Amaranth watches and one Aperture Nocturne. Choose **Fill demo details**, **Express delivery**, and **Use demo payment**. Review and confirmation show a simulated total of CAD $26,696.25.

```sh
npx playwright install chromium
npm run check
```

The check runs formatting, lint, strict type checking, Vitest, the production build and desktop and mobile Chromium tests. After building, install the additional engines with `npx playwright install firefox webkit` and run `npm run test:cross-browser`. Playwright starts the production server on port 3117.

## Release

The canonical production domain and release approval are pending. Physical-device and live screen-reader checks remain open. Generated photography and four Bloom dial tints remain portfolio imagery, with replacement requirements tracked for Phase 8B. [Deployment guide](docs/deployment.md) · [Photography checklist](docs/visual-assets.md#prioritized-production-checklist)

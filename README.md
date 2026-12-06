# Valtier

Valtier is a luxury watch storefront built as a frontend engineering portfolio project. Two interactive exhibitions introduce 11 timepieces, then lead into a shared catalogue, product galleries and a complete guest checkout.

**[Explore the live storefront](https://valtier-watches.vercel.app/)** · [Portfolio case study](docs/portfolio/case-study.md) · [Stills and recordings](docs/portfolio/release-collection/README.md)

| Bloom                                                                                                                                                                                             | Aperture                                                                                                                                                                                                    |
| :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [![Six Bloom watches arranged radially against a pale silver backdrop](docs/portfolio/release-collection/stills/bloom-radial-desktop.webp)](https://valtier-watches.vercel.app/collections/bloom) | [![Aperture Nocturne framed by a circular optical viewer against a dark backdrop](docs/portfolio/release-collection/stills/aperture-desktop.webp)](https://valtier-watches.vercel.app/collections/aperture) |
| Six textured dials in a radial exhibition.                                                                                                                                                        | Five openworked editions in an optical viewer.                                                                                                                                                              |

Valtier is a fictional watchmaker. The photography is AI-generated, and every transaction is simulated.

## Storefront experience

- **Collection exhibitions.** Bloom rotates six watches into a three-watch view so visitors can compare adjacent finishes. Back reverses the same animation at a faster pace. Aperture holds the current photograph while the next one loads, then transitions between the full watch, dial detail and caseback. Both support keyboard navigation and reduced motion. [Bloom interaction](docs/portfolio/release-collection/recordings/arrival-to-bloom.mp4) · [Aperture viewer](docs/portfolio/release-collection/recordings/aperture-optical-viewer.mp4)
- **Catalogue and product exploration.** Search, filter by collection and sort all 11 watches in one catalogue. Product pages pair finish selection and photographic galleries with specifications and related timepieces. Craftsmanship and the Journal offer closer looks at the watches and their design. [Catalogue](https://valtier-watches.vercel.app/timepieces) · [Mobile product detail](docs/portfolio/release-collection/stills/nocturne-phone.webp)
- **Shopping.** Save watches, adjust quantities in the bag and complete a Canadian guest order with demo details, delivery selection, review and confirmation. [Mobile shopping and checkout](docs/portfolio/release-collection/recordings/mobile-demo-order.mp4)

## Frontend engineering

- **Collection architecture.** Typed collection records drive discovery, search, static product routes and metadata. New collections can use the shared editorial layout, while Bloom and Aperture supply their own exhibitions. [Adding a collection](docs/architecture.md#adding-a-collection)
- **Navigation state restoration.** Catalogue queries, filters and sort order live in the URL. Returning from a product restores the originating scroll position and card focus. Aperture also restores the selected edition and photograph when visitors return to its exhibition.
- **Responsive images.** Collection manifests define image roles, intrinsic dimensions and focal points. Next Image selects responsive sources, and catalogue cards size requests around each collection’s visible watch silhouette.
- **Commerce state and validation.** Zustand persists the wishlist and bag across visits and synchronizes open tabs. React Hook Form keeps guest details in memory, and Zod validates them before review and submission. Shared integer-cent calculations keep CAD totals consistent across the bag, checkout and receipt.

## Technology stack

- **Framework and hosting** · Next.js App Router, React, strict TypeScript, Vercel
- **Interface and motion** · Tailwind CSS, PostCSS, CSS transitions, Web Animations API, Motion in the design system, self-hosted Inter and Instrument Serif
- **Images and commerce** · Next Image, Sharp, Zustand, React Hook Form, Zod and Zod Mini
- **Quality** · Vitest, Playwright, axe-core, Lighthouse, ESLint, Prettier

## Performance and testing

The figures below are medians from three navigations per route and profile on a local production build, with the image optimizer warmed. Lighthouse 13.6.0 ran in headless Chrome 158. These are lab measurements. [Method and raw results](docs/portfolio/release-collection/acceptance.md)

| Route              | Mobile performance | Mobile LCP | Desktop performance |
| :----------------- | -----------------: | ---------: | ------------------: |
| Watches            |                 98 |     2.05 s |                 100 |
| Populated checkout |                 99 |     1.23 s |                 100 |

The acceptance run passed 26 unit tests and 96 desktop and mobile Chromium checks, including axe scans, catalogue history, persistence and checkout privacy. Firefox and WebKit passed 87 of 88 checks on the initial extended run. The single Firefox navigation timeout passed on an isolated rerun. Targeted keyboard, narrow-layout and reduced-motion checks also passed in all three engines. Physical-device and live screen-reader testing remain open. [Browser coverage and evidence](docs/portfolio/release-collection/acceptance.md#current-build-checks)

## Run locally

Use Node.js 26.x and npm.

```sh
npm ci
npm run dev
```

Open the [storefront](http://localhost:3000/) or the [local design system](http://localhost:3000/design-system). To try a mixed-collection order, add two Bloom Amaranth watches and one Aperture Nocturne. In checkout, select **Fill demo details**, **Express delivery** and **Use demo payment**. The simulated total is CAD $26,696.25.

```sh
npx playwright install chromium
npm run check
```

The check runs formatting, lint, type checking, Vitest, the production build and desktop and mobile Chromium tests. After building, run `npx playwright install firefox webkit` and `npm run test:cross-browser` for the additional engines. Playwright starts its production server on port 3117.

## Project documentation

[Architecture](docs/architecture.md) · [UI standards](docs/ui-standards.md) · [Engineering review](docs/review/engineering-quality.md) · [Visual asset standards](docs/visual-assets.md) · [Deployment and rollback](docs/deployment.md)

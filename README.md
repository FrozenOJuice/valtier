# Valtier

Valtier is a frontend portfolio project for a fictional luxury watchmaker. Its first collection, Contour, follows one 39 mm automatic watch through four dial finishes. Visitors can compare them, inspect the construction and complete a simulated Canadian guest order. The watch imagery is AI-generated. Checkout uses fictional details and a demo payment method.

![Valtier's desktop homepage with the Contour Ivory watch beside the campaign headline](docs/portfolio/campaign.webp)

[Portfolio case study](docs/portfolio/case-study.md) · [Release and rollback guide](docs/deployment.md)

## Inside the storefront

- **Discovery.** Search by name or dial colour, filter and sort the catalogue, then share the resulting URL. Each finish has a dedicated product page with its reference, CAD price, fullscreen gallery and technical specifications. [Phone product view](docs/portfolio/verdant.webp)
- **Craftsmanship.** Six annotated photographic studies explain the dial, crystal, case, bracelet, crown and movement. Each numbered point has a corresponding text control. A reader can continue from a detail into the relevant Journal essay. [Explore the dial](docs/portfolio/construction.webp)
- **Editorial.** The Journal uses a shared reading layout with different openings. In the dial-finishing essay, Ivory and Midnight sit side by side so the reader can compare how light reveals the same texture. [Tablet article](docs/portfolio/journal.webp)
- **Shopping.** The bag and wishlist survive a reload. Guest checkout supports address validation, delivery choice, review and a fictional receipt. Contact and address fields stay in memory. [Bag on tablet](docs/review/phase-8a/selected-tablet.webp) · [Order review on phone](docs/review/phase-8a/order-review-mobile.webp)

## Frontend architecture

| Concern                | Implementation                                                                                                                                                                                                     |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Routes and content     | Next.js App Router and strict TypeScript. Server components render the product and editorial content from typed local records.                                                                                     |
| Photography and layout | A collection manifest carries each image’s dimensions, crop focus and description. Responsive images, local Instrument Serif and Inter, and shared Tailwind CSS tokens carry the visual system across breakpoints. |
| Interactions           | Client components handle the gallery, annotations and drawers. Motion and CSS transitions respect reduced-motion settings. The shared layout loads drawer code when a shopper opens a panel.                       |
| Commerce               | Zustand holds bag and wishlist selections. React Hook Form and Zod manage the guest form. Integer-cent pricing keeps the bag, review and receipt in agreement.                                                     |

The project runs without a commerce backend, API credentials or a payment provider. [Architecture and data ownership](docs/architecture.md)

## Performance and testing

On the Phase 8C **local production builds**, median mobile Lighthouse performance was **97** for Home, **96** for Timepieces and **97** for Contour Ivory. All three desktop medians were **100**. The populated checkout’s mobile layout shift fell from **0.328 to 0.000**. Our Story measured **94** on mobile. These are lab measurements with simulated throttling. [Conditions and route-by-route measurements](docs/review/engineering-quality.md)

Vitest covers catalogue data, image records, prices and deployment settings. Playwright exercises real browser navigation, keyboard focus, axe accessibility checks and the journey from discovery to receipt, including checks for guest data in requests and browser storage. In Phase 8D, 24 unit tests and 70 desktop and mobile Chromium checks passed. A separate production rehearsal passed 20 release checks across Chromium, Firefox and WebKit. [Release verification](docs/deployment.md#local-verification)

## Run locally

Use Node.js 26.x and npm.

```sh
npm ci
npm run dev
```

Open the [storefront](http://localhost:3000/) or [local design system](http://localhost:3000/design-system). To try checkout, choose Midnight, add it to the bag, set the quantity to two and use fictional Canadian contact and address details. Express delivery brings the demo total to CAD $7,271.25.

```sh
npx playwright install chromium
npm run check
```

The check runs Prettier, ESLint, strict TypeScript, Vitest, the production build and desktop and mobile Chromium tests. After the build, install the additional engines with `npx playwright install firefox webkit` and run `npm run test:cross-browser`. Playwright starts its own local production server on port 3117.

## Release status

Prepared for Vercel. The production domain and release approval are pending. Physical-device and live screen-reader checks remain open, together with the people-free photography replacements. [Release procedure](docs/deployment.md) · [Photography checklist](docs/visual-assets.md#prioritized-production-checklist) · [Storefront audit](docs/review/final-audit.md)

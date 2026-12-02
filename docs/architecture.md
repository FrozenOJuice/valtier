# Architecture

| Location                                               | Responsibility                                                                         |
| ------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| `src/app/(storefront)/`                                | Public shopping, craftsmanship and guest checkout routes, shared navigation and footer |
| `src/app/design-system/`                               | Internal component preview, with its own navigation and noindex metadata               |
| `src/app/layout.tsx`, `src/styles/tokens.css`          | Locally preloaded brand fonts and shared Tailwind theme                                |
| `src/components/ui/`, `src/components/preview/`        | Reusable primitives and internal specimens                                             |
| `src/components/storefront/`                           | Campaign, responsive images, navigation controls and native discovery dialog           |
| `src/data/contour.ts`                                  | Specifications, currency, integer minor-unit price and stable finish IDs               |
| `src/data/media/`                                      | Collection-indexed media registry and front, angle and dial view sets                  |
| `src/features/collection/`, `src/features/storefront/` | Preview selection, global panel state, device-local wishlist and bag                   |
| `tests/e2e/`                                           | Production browser flows for the storefront and internal preview                       |

The public route group and root missing-page boundary render the same storefront shell. Its navigation links derive the current department from the pathname, including collection and article descendants.

Static content and homepage images render on the server. The storefront layout shares one native dialog between navigation, search, saved finishes and the bag preview. Client controls subscribe to Zustand and receive only the display metadata they need. Global search and catalogue search match product names, colour aliases and specifications. The device-local wishlist stores collection-qualified IDs. Its versioned migration carries forward saved Phase 3 finishes. Panel searches, open panels and image selection are transient. Catalogue searches are shareable.

The media adapter reads the supplied manifest once per collection. Components request semantic roles such as `hero-mobile` and `verdant.front`. To replace an image, update the corresponding manifest entry and file while retaining its ID. To add a collection, register its manifest under its own collection key. Entries carry intrinsic dimensions, a normalized focal point, alt text and production notes. Only browser-facing metadata goes to image components. Vitest verifies the manifest against the actual WebPs.

The campaign uses an art-directed picture element with Next-generated source sets. Other placements use Next Image. Real dimensions or explicit aspect ratios reserve space before download. The homepage prioritises the active campaign source. Product pages prioritise the selected gallery photograph.

The internal preview keeps its React Hook Form and Zod specimen. No backend, environment variables or accounts are required. The design manual and its schematic are for local review. Hosted builds return HTTP 404 on its route. See the [README](../README.md) for validation commands.

## Discovery routes and state

`src/data/catalogue.ts` joins collections, prices, specifications and media into a shared product model. Register future collections there with a unique slug and stable product IDs. The catalogue flattens their products; the collection route selects only the requested collection. Unknown slugs return 404. The grid, product pages, search, wishlist and bag consume the same products.

`/timepieces` and `/collections/[slug]` render the requested results on the server and share the discovery component. The URL records the current view. `q` stores search text, repeated `dial` values combine with OR, and `sort=name-asc` or `sort=name-desc` orders the matches. Omitted sort uses collection order. Filtering intersects selected dials with search matches. Unknown options fall back safely. Reset removes the discovery keys and preserves unrelated query parameters.

Native history updates retain scroll position. One focused typing session shares a history entry; filter and sort changes create individual entries. Back, Forward and reload restore the view. Extend the pure query functions and scoped filter choices when the catalogue gains a meaningful distinguishing attribute.

## Product and craftsmanship routes

`/timepieces/[productId]` generates static pages from catalogue IDs. A finish has one stable URL, reference and description. Swatch links navigate to sibling products, preserving browser history. Related links come from the same collection. Unknown product IDs return 404. Register products and an optional construction-study provider on the collection to reuse the page layout.

`src/components/product/` owns the purchase controls and three-view gallery. The fullscreen viewer loads on demand and uses native dialog focus containment and a scrollable image for panning at 2×. The existing wishlist store and bag both retain collection-qualified product IDs locally. The purchase action opens the header bag panel. Existing lines can be adjusted on the bag page. Prices and display names come from the catalogue when rendering.

`src/data/craftsmanship.ts` pairs six Contour topics with media registry entries and annotation coordinates, expressed as percentages of the uncropped image. The shared explorer renders on both the product page and `/craftsmanship`. Dial and crystal studies use the active finish. The remaining studies show shared hardware, with the Ivory crown view and illustrative rear study labelled. Topic, annotation and gallery zoom selections are local to the current view.

## Simulated commerce

`/bag`, `/wishlist`, `/checkout` and `/checkout/confirmation` share the storefront layout. They hydrate the device’s selection before showing empty states. `src/features/commerce/bag.ts` joins stored lines to the catalogue, calculates quantities and formats CAD totals. Prices always come from the current catalogue. Every total uses integer cents, including the rounded 5% demo tax on merchandise and shipping.

The bag retains the `valtier-bag-preview` key. Version 1 migrates each Phase 5 ID to quantity one and discards invalid or unknown lines. Controls permit 1–99 per finish. Saving a line to the wishlist moves the entire line and saves one finish. Adding from the wishlist adds one unit and keeps the favourite. Header count, preview, pages and totals read the same Zustand state. Storage events synchronize open storefront tabs.

React Hook Form holds the guest draft in memory. Zod validates the active fields before advancing and the complete draft before confirmation. Only the step name enters browser history. Back and Forward restore reached steps while checkout is mounted. Reloading or leaving restarts the personal fields. The submit handler uses a synchronous guard, checks the bag again and serializes placement across tabs when the Web Locks API is available. Completing an order clears the bag and form.

The tab’s session storage holds only the latest random fictional reference, unit count, delivery method code and total in cents. These fields support a confirmation refresh. The schema excludes names, email, addresses and payment data. Checkout uses local state throughout and has no submission endpoint, analytics integration or payment provider.

## Editorial routes and content

`/our-story` is a composed brand page. `/journal` uses the first record in `src/data/journal/articles.ts` as its lead essay and lists the rest in editorial order. `/journal/[slug]` generates one static route per record and returns 404 for unpublished slugs. The desktop navigation, mobile menu and footer share the same route definitions. The original homepage section IDs remain valid.

To publish an essay, give it a stable slug, headline, section, publication date, description, registered collection and product ID, and related slugs. Choose an opening composition and supply its captioned media from the collection registry. Use chapters for the body, with optional inset photographs or a pull quote drawn from the text. One server-rendered layout supplies the reading order, publication line, article metadata, related links and product destination. Content can use any registered collection’s media. The integrity test checks editorial routes and product relationships.

The standalone craftsmanship page passes short Journal link labels and URLs to the client explorer. Its current topic determines the reading link. The product-page explorer keeps its existing inspection flow. Article prose and metadata stay on the server.

The mechanics essay describes conventional winding and regulation. The general mechanism was checked against [Seiko’s mechanical-watch explanation](https://www.seikowatches.com/jp-ja/customerservice/knowledge/mechanical) and [automatic winding instructions](https://www.seikowatches.com/instructions/html/SEIKO_4R35_4R36_D_EN/WMVESYwdvkxzuv). Model-specific figures and instructions do not apply to Contour.

The dial essay uses stamping as a general example of how relief and colour can be set in separate operations. The technical reference is [Grand Seiko’s account of stamping and colouring a dial](https://www.grand-seiko.com/us-en/collections/evolution9/chronosje-2).

## Production delivery and metadata

The storefront shell renders on the server. Its small client runtime restores saved selections and synchronizes tabs. Opening a drawer loads its UI and catalogue data. The shell no longer serializes product records for a closed drawer. The bag and wishlist validate restored IDs against the lightweight collection definitions. When adding a collection, register its finish definitions in `src/data/product-ids.ts` and its matching product records in `src/data/catalogue.ts`. The catalogue integrity test checks that the restoration set matches the published products.

Public titles, clean canonical paths and share previews are assembled in `src/lib/site.ts`. The sitemap draws from the catalogue and Journal registries. The homepage describes the fictional portfolio as a WebSite and the essays carry Article microdata. Transactional routes opt out of indexing. `src/lib/deployment.ts` derives the canonical origin and internal manual availability from the build environment. See the [release guide](deployment.md) for hosted configuration and preview indexing.

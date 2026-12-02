# Architecture

| Location                                               | Responsibility                                                                  |
| ------------------------------------------------------ | ------------------------------------------------------------------------------- |
| `src/app/(storefront)/`                                | Public homepage, Timepieces and collection routes, shared navigation and footer |
| `src/app/design-system/`                               | Internal component preview, with its own navigation and noindex metadata        |
| `src/app/layout.tsx`, `src/styles/tokens.css`          | Locally preloaded brand fonts and shared Tailwind theme                         |
| `src/components/ui/`, `src/components/preview/`        | Reusable primitives and internal specimens                                      |
| `src/components/storefront/`                           | Campaign, responsive images, navigation controls and native discovery dialog    |
| `src/data/contour.ts`                                  | Specifications, currency, integer minor-unit price and stable finish IDs        |
| `src/data/media/`                                      | Collection-indexed media registry and front, angle and dial view sets           |
| `src/features/collection/`, `src/features/storefront/` | Preview selection, storefront panel state and local wishlist                    |
| `tests/e2e/`                                           | Production browser flows for the storefront and internal preview                |

Static content and homepage images render on the server. The storefront layout shares one native dialog between navigation, search, saved finishes, the bag explanation and dial inspection. Client controls subscribe to Zustand and receive only the display metadata they need. Global search and catalogue search match product names, colour aliases and specifications. The device-local wishlist stores collection-qualified IDs. Its versioned migration carries forward saved Phase 3 finishes. Panel searches, open panels and image selection are transient. Catalogue searches are shareable.

The media adapter reads the supplied manifest once per collection. Components request semantic roles such as `hero-mobile` and `verdant.front`. To replace an image, update the corresponding manifest entry and file while retaining its ID. To add a collection, register its manifest under its own collection key. Entries carry intrinsic dimensions, a normalized focal point, alt text and production notes. Only browser-facing metadata goes to image components. Vitest verifies the manifest against the actual WebPs.

The campaign uses an art-directed picture element with Next-generated source sets. Other placements use Next Image. Real dimensions or explicit aspect ratios reserve space before download. Only the active campaign source loads eagerly at high priority.

The internal preview keeps its React Hook Form and Zod specimen. No backend, environment variables or accounts are required. Deployment access controls are needed for private review of the internal route. See the [README](../README.md) for validation commands.

## Discovery routes and state

`src/data/catalogue.ts` joins collections, prices, specifications and media into a shared product model. Register future collections there with a unique slug and stable product IDs. The catalogue flattens their products; the collection route selects only the requested collection. Unknown slugs return 404. The grid, wishlist and inspection panel consume the same products.

`/timepieces` and `/collections/[slug]` render the requested results on the server and share the discovery component. The URL records the current view. `q` stores search text, repeated `dial` values combine with OR, and `sort=name-asc` or `sort=name-desc` orders the matches. Omitted sort uses collection order. Filtering intersects selected dials with search matches. Unknown options fall back safely. Reset removes the discovery keys and preserves unrelated query parameters.

Native history updates retain scroll position. One focused typing session shares a history entry; filter and sort changes create individual entries. Back, Forward and reload restore the view. Extend the pure query functions and scoped filter choices when the catalogue gains a meaningful distinguishing attribute.

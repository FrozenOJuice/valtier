# Architecture

| Location                                               | Responsibility                                                                  |
| ------------------------------------------------------ | ------------------------------------------------------------------------------- |
| `src/app/(storefront)/`                                | Public homepage, shared navigation and footer, route-specific layout and styles |
| `src/app/design-system/`                               | Internal component preview, with its own navigation and noindex metadata        |
| `src/app/layout.tsx`, `src/styles/tokens.css`          | Locally preloaded brand fonts and shared Tailwind theme                         |
| `src/components/ui/`, `src/components/preview/`        | Reusable primitives and internal specimens                                      |
| `src/components/storefront/`                           | Campaign, responsive images, navigation controls and native discovery dialog    |
| `src/data/contour.ts`                                  | Specifications, currency, integer minor-unit price and stable finish IDs        |
| `src/data/media/`                                      | Collection-indexed media registry and front, angle and dial view sets           |
| `src/features/collection/`, `src/features/storefront/` | Preview selection, storefront panel state and local wishlist                    |
| `tests/e2e/`                                           | Production browser flows for both routes                                        |

Static content and homepage images render on the server. The storefront layout shares one native dialog between navigation, search, saved finishes, the bag explanation and dial inspection. Client controls subscribe to Zustand and receive only the display metadata they need. The search filters the four local collection/finish names. Wishlist IDs persist on the current device and are checked against the catalogue during hydration. Search terms, open panels and image selection are transient.

The media adapter reads the supplied manifest once per collection. Components request semantic roles such as `hero-mobile` and `verdant.front`. To replace an image, update the corresponding manifest entry and file while retaining its ID. To add a collection, register its manifest under its own collection key. Entries carry intrinsic dimensions, a normalized focal point, alt text and production notes. Only browser-facing metadata goes to image components. Vitest verifies the manifest against the actual WebPs.

The campaign uses an art-directed picture element with Next-generated source sets. Other placements use Next Image. Real dimensions or explicit aspect ratios reserve space before download. Only the active campaign source loads eagerly at high priority.

The internal preview keeps its React Hook Form and Zod specimen. No backend, environment variables or accounts are required. Deployment access controls are needed for private review of the internal route. See the [README](../README.md) for validation commands.

# Storefront image refinement

The source audit identified soft crops in the construction and Journal views, outlines that cut through bracelet edges, and 504 × 504 Aperture sheet crops appearing in large optical views. Refreshed photographs use versioned WebPs. The previous files remain available as references.

| Placement                                                    | Refreshed WebP                                                                    | Native dimensions                       |
| ------------------------------------------------------------ | --------------------------------------------------------------------------------- | --------------------------------------- |
| Bloom product gallery and catalogue inspection               | `public/products/bloom/{ivory,midnight,verdant}/bloom-*-angle-cutout.webp`        | About 1122 × 1402                       |
| Bloom product Dial, Craftsmanship and Journal                | `public/products/bloom/{ivory,midnight,verdant}/bloom-*-dial-macro-v2.webp`       | 1254 × 1254                             |
| Bloom Case, Movement and Journal                             | `public/products/bloom/shared/bloom-{side-profile,caseback}-v2.webp`              | 1536 × 1024 and 1254 × 1254             |
| Bloom bracelet, crown and mechanics studies                  | `public/editorial/bloom/bloom-{bracelet-detail,crown-detail,watchmaking}-v2.webp` | 1448 × 1086, 1254 × 1254 and 1672 × 941 |
| Aperture exhibition, product fronts and catalogue inspection | `public/products/aperture/{edition}/{front,angle}-studio.webp`                    | 1254 × 1254                             |
| Aperture Nocturne optics, product, Journal and Our Story     | `public/products/aperture/nocturne/{caseback,dial}-studio.webp`                   | 1254 × 1254                             |

## Generation brief

The built-in ImageGen tool used the previous view as a reference for each image. The shared brief called for people-free studio photographs, including reflections, with restrained light and the existing case shape, materials and finish. The watch-only frames called for true transparency and space around the visible bracelet or strap. The Bloom macros called for readable Bloom lettering, applied indices, visible dial relief and the framed date at three o’clock. The caseback and tabletop frames show illustrative movements. Aperture briefs preserved the distinct finish and bridge colours of each edition, with close framing on the violet bridges for the Nocturne macro.

## Placement and review

Gallery Dial views have a circular crop, with consistent spacing around the subject. Gallery sizing respects the source width. The construction viewer uses gentler magnification for older, smaller sources. The integrated bracelet essay now leads with a native landscape link study and uses the angled photograph beside the related text. The Aperture optic clips the rotating rim within its bounds to prevent horizontal overflow on narrow viewports.

Chromium checks at 1440, 820 and 390 CSS pixels covered responsive crops, gallery image decoding and construction focal points. The same checks followed Aperture photographs through search, wishlist, shopping bag and checkout.

New assets remain drafts. Phase 8B still requires dedicated photographic masters for the four tinted Bloom finishes, front photography with consistent dial lettering, and matching Aperture profiles, bridge macros and casebacks. The production requirements in the [visual asset brief](../visual-assets.md) remain open.

## Catalogue angle follow-up

- `public/products/bloom/verdant/bloom-verdant-angle-cutout-v2.webp` shows the connected rear links and clasp. Built-in ImageGen used the previous Verdant cutout and its original three-quarter photo as references. The brief kept the angle, steel, green dial, lettering and three o’clock date, and called for the complete bracelet loop with transparent negative space and people-free reflections.
- `public/products/aperture/{argent,obsidian,cobalt,aurum}/angle-studio-v2.webp` matches the approved Nocturne composition. Built-in ImageGen used the Nocturne angle as the framing reference and each edition’s front for its materials. The brief kept the watch head scale, three-quarter angle and short leather strap sections, with a transparent background and people-free reflections.
- Bloom front photographs use a case-only saturation adjustment keyed to the dial mask. This aligns the steel with the cooler three-quarter photographs and preserves the dial colours and source geometry.

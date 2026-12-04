# Valtier final acceptance audit

Reviewed on 4 December 2026.

**CONDITIONAL GO for portfolio release.** The owner still needs to approve the canonical hostname and authorize release. Repeat direct-page, indexing, image and guest-checkout checks on the protected Vercel candidate before promoting it. The rehearsal used local production builds and a reserved example hostname.

## Findings and fixes

| Finding                                                                                                                            | Resolution                                                                                                                                                                                                                                    |
| ---------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Direct missing product and essay URLs returned 404 but failed hydration. An unknown collection could render two storefront shells. | Kept unavailable navigation neutral from server render through hydration and restricted collection slugs to the registered static paths. Added a browser regression for one header and footer, correct status, and an operable search dialog. |
| A delayed lead image on the automatic-movements essay moved the following content by 195 px at 390 px wide.                        | Retained the native aspect ratio on phones. A regression test delays this photo and checks that its reserved and decoded heights agree.                                                                                                       |
| Arrival had no homepage Open Graph image after the redesign.                                                                       | Restored the share preview using the existing people-free Bloom and Aperture artwork. Checked the metadata URL and the image response in the release configuration.                                                                           |
| Two collection fields had no consumer. The case study and some engineering notes still described Contour and retired controls.     | Removed the unused fields and updated the portfolio and developer docs. Compatibility routes, versioned storage keys and historic product records remain in use.                                                                              |

## Storefront verification

The release worktree passed `npm run check`, including 26 unit tests and 96 desktop and mobile Chromium tests. Firefox and WebKit passed 44 storefront tests each. The upload-filtered builds passed three Preview checks and six Production checks. A separate Production build with `SITE_URL` absent failed with the expected configuration error.

- Captured the 23 indexable pages, two archived editions, Aperture’s construction variant, four transaction routes and missing-page recovery at 1440 × 900, 820 × 1180 and 390 × 844. The browser pass included 36 page states at each size, including empty results and empty commerce. All 57 gallery selections across current and archival products decoded at each size. Reviewed layout, typography, crops and people-free source photography. [Selected screenshots](../portfolio/screenshots/)
- Inventoried visible controls and resolved 105 internal link targets from the captured states. The missing page’s own skip fragment correctly shares its page’s 404 status. Verified active departments, collection breadcrumbs, product finish selection, catalogue scroll and focus restoration, search dismissal, article links and browser history. [Wayfinding conventions](wayfinding.md)
- On collection pages the breadcrumb and the explicit Browse all watches link share a destination. They retain their location and exit roles in the approved composition. The collection’s shopping action opens its filtered inventory.
- Exercised all six Bloom focus and return paths, all 15 Aperture edition and view combinations with motion enabled, and both details for each of the nine construction studies. Rechecked all three fixed missing routes at each viewport. The movement essay photograph changed height by less than one pixel during the delayed-image replay at each size.
- Purchased two Bloom Amaranth watches and one Aperture Nocturne. The CAD $25,400.00 subtotal, $25.00 express delivery and $1,271.25 demo tax produced the same CAD $26,696.25 review and receipt. Verified quantity changes, wishlist and bag persistence, invalid step recovery and duplicate submission. Captured requests, history and storage contained no guest details. Simulated receipt storage contained only the reference, count, delivery code and total.
- Used axe WCAG 2.0–2.2 A/AA tags on the desktop and phone page states. The captured states had zero reported violations. Keyboard and reduced-motion checks covered the search and menu dialogs, collection controls, galleries, craftsmanship and checkout. Physical-device and live screen-reader verification remain open. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

## Performance and discovery

The redesigned production survey ran Lighthouse 13.6.0 in Chrome 158 with the [Phase 8C lab setup](engineering-quality.md#benchmark). The runner warmed the optimizer, then measured fresh navigations under the mobile and desktop throttling profiles. It recorded 76 observations over 32 paths including the old Bloom redirect, private routes, the local manual and a true 404. Home, Watches and Ivory use three-run medians. Other survey routes use one observation per profile. These local results compare route experiences across the two designs. Field INP, the 75th-percentile Core Web Vitals and deployed CDN timing remain unmeasured. [Lab and field measurement](https://web.dev/articles/vitals) · [Raw observations](acceptance/lighthouse.csv)

| Comparable route   | Mobile performance, Phase 8C → redesign | Mobile LCP, Phase 8C → redesign | Desktop performance, Phase 8C → redesign |
| ------------------ | --------------------------------------: | ------------------------------: | ---------------------------------------: |
| Home               |                                97 → 100 |                 2.56 s → 1.21 s |                                100 → 100 |
| Watches            |                                 96 → 93 |                 2.80 s → 3.14 s |                                100 → 100 |
| Ivory product      |                                 97 → 99 |                 2.47 s → 2.26 s |                                100 → 100 |
| Our Story          |                                 94 → 99 |                 3.02 s → 1.96 s |                                100 → 100 |
| Populated checkout |                                100 → 93 |                 0.91 s → 3.29 s |                                100 → 100 |

Median mobile Home transfer fell from 381 to 347 KiB while JavaScript rose from 151 to 171 KiB. Watches transferred 373 KiB and Ivory 399 KiB. One mobile Home sample recorded 2.52 s of total blocking time and scored 71. The other two scored 100 with 16 ms of blocking time. Watches and checkout remained below the former 95 target in this survey. All surveyed paths scored 100 for Lighthouse accessibility. All 23 indexable paths scored 100 for SEO in both profiles. Private and recovery paths intentionally restrict indexing.

Lighthouse flagged its back/forward cache diagnostic on Home and Watches. Browser tests verified route history, filtering and scroll restoration independently.

The final upload-filtered Production rehearsal repeated Home, Watches, checkout and the movement essay three times per profile. It used the same tools and throttling profiles with a reserved HTTPS origin for canonicals. The four desktop medians were 100. One desktop Watches sample scored 81 with 438 ms of blocking time, while the other two scored 100. [Final retest observations](acceptance/lighthouse.csv)

| Final retest                      | Mobile performance | Mobile LCP | Mobile CLS |
| --------------------------------- | -----------------: | ---------: | ---------: |
| Home                              |                100 |     1.23 s |      0.000 |
| Watches                           |                 98 |     2.35 s |      0.000 |
| Populated checkout                |                 92 |     3.34 s |      0.000 |
| Understanding automatic movements |                 98 |     2.34 s |      0.000 |

## Engineering and release

- The typed collection registry drives catalogue, product pages, saved IDs, search and sitemap. The standard collection template supports another collection. Bespoke campaigns and construction studies keep their own presentation and content. Contour references in production code serve redirects or storage migration. The old `/bloom` prototype is a permanent redirect. Superseded photo sources remain available for provenance and compatible asset URLs. [Architecture](../architecture.md) · [Image provenance](image-refinement.md)
- The full lockfile advisory audit and frozen install reported zero known vulnerabilities. The install reported the existing ESLint 9 deprecation and optional macOS `fsevents` install-script notice. No commerce backend, credentials or payment provider are required.
- The upload-filtered rehearsal used Node.js 26.x. Production requires a public HTTPS `SITE_URL`. Preview ignores an inherited value, sends a noindex header, disallows crawling and exposes an empty sitemap. Production serves 23 canonical URLs, portfolio-aware WebSite and Article data, and private-route robots directives. Hosted configurations exclude the design manual. The remaining live checks cover DNS, TLS, headers, protected access and deployment promotion. [Release and rollback guide](../deployment.md) · [Vercel Node.js runtimes](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions)
- Direct Production probes verified 10 compatibility redirects, including preserved filter values, and fetched AVIF and WebP responses from the image optimizer with `Vary: Accept` and a one-day cache lifetime. Fingerprinted JavaScript carried a one-year immutable cache policy. These response measurements are from loopback.
- Generated concept photography is disclosed in the portfolio. Four Bloom finishes still use illustrative tinting. Secondary Aperture images vary in resolution and archival Bloom lettering differs from current photography. Phase 8B remains open for approved people-free replacements. [Production photography checklist](../visual-assets.md#prioritized-production-checklist)

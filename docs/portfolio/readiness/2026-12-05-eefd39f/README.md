# Valtier portfolio readiness audit

**Conditional GO for portfolio release.** The current design and shopping journey are ready for portfolio review. Public release still depends on an approved canonical hostname, deployment approval, and smoke testing on the protected Vercel candidate. Physical-device and live screen-reader checks remain open.

## Source and reproduction

Captured on 5 December 2026 from the authoritative checkout at `/Users/joeldehoog/Developer/valtier`. This was the only Git worktree. The active branch was `main`, with a clean checkout at `eefd39f989bbc366da61d31da1c9cf060298bc2e`, “fix: resolve final acceptance issues and document Valtier’s portfolio release.” The audited storefront source is that revision. The new uncommitted files are this audit and its evidence.

The application was built with Node 26.13.1 and Next.js 16.4.6 and launched with `next start` at <http://127.0.0.1:3128>. Both build and server used the loopback URL as `SITE_URL`. The local build exposes the internal design manual. Hosted configuration and release instructions are recorded separately. [Deployment guide](../../../deployment.md)

## What holds up

- **Collection identity.** Arrival’s custom letterforms establish the brand before products appear. Bloom’s six-watch radial turns into a selected watch and its neighbours, then reverses at twice the playback rate. Aperture’s dark optical frame gives its openworked movement a different character. It holds the previous photograph while the incoming one loads. The brighter product surfaces, dark exhibition and editorial headings use colour and type consistently. [Arrival](arrival-desktop.webp) · [Bloom radial](bloom-desktop.webp) · [Bloom focus](bloom-verdant-focus-desktop.webp) · [Aperture](aperture-desktop.webp) · [Phone dial](aperture-dial-phone.webp)
- **Exhibition to inventory.** One grid covers both collections. The catalogue remembers search, filters, order, scroll and originating card focus. Inline galleries offer named views at a stable size. The current release resolves Verdant’s complete bracelet, the cooler Bloom front treatment and the tighter Aperture obliques. [Watches](watches-desktop.webp) · [Cobalt hover](cobalt-hover-desktop.webp) · [Nocturne on phone](nocturne-phone.webp) · [Verdant angle](verdant-complete-bracelet-phone.webp)
- **Depth beyond the campaign.** Labelled optical studies, five Journal essays and the brand page give the watches context. Typed local records drive catalogue, product routes, search, saved IDs and sitemap. Shared image metadata carries dimensions and focal points, and responsive delivery keeps the photographs within dedicated frames. A future collection can use the standard presentation. A bespoke exhibition or study still needs its own art direction. [Craftsmanship](craftsmanship-tablet.webp) · [Journal](journal-tablet.webp)
- **Credible demo commerce.** Purchased two Bloom Amaranth watches and one Aperture Nocturne. A CAD $25,400.00 subtotal, $25.00 express delivery and $1,271.25 demo tax gave the expected CAD $26,696.25 review and receipt. Checked validation, invalid step recovery, duplicate submission, persistence, legacy migration and tab synchronization. Automated checks verified the absence of guest details from requests, history and browser storage. [Bag](bag-phone.webp) · [Review](review-phone.webp) · [Receipt](receipt-phone.webp)

## Recommended improvements

1. **Align the photography masters.** Verdant’s live front still says “Contour” while its angle says “Bloom.” Some other Bloom fronts use the same earlier home series. Four finishes still use rendered dial tints. Aperture’s 504 px secondary views also show softer detail than its newer 1254 px fronts and angles. The current selected files decoded successfully. Visually reviewed the 47 live photographs and related share or construction assets in the contact sheets for people and visible reflections. Phase 8B remains open. [Verdant lettering evidence](verdant-front-lettering-evidence.webp) · [Verdant angle](verdant-complete-bracelet-phone.webp) · [Photo brief](../../../visual-assets.md)
2. **Profile catalogue and checkout on a real phone.** These were the slower mobile routes in the lab. The phone checkout is deliberately more utilitarian than the exhibitions. Its review summary and final action follow the details in a long scroll. Verify that sequence on a physical phone before considering layout changes. The 600 ms Bloom opening showed occasional isolated long frame intervals under concurrent local browser testing. Aperture’s sampled dial changes settled without intervals above 32 ms on this host. These are headless browser samples, with device and compositor performance still to verify.
3. **Close the hosted release checks.** Confirm the canonical hostname, then check protected access, headers, indexing, deep product links and the demo order against the staged build. Keep the fiction and generated imagery disclosure clear wherever the project is presented. [Release checklist](../../../deployment.md)

## Coverage and limits

`npm run check` passed formatting, lint, strict TypeScript, 26 Vitest tests, the production build and 96 Chromium checks. Firefox and WebKit passed 44 checks each. Unit tests cover media records, intrinsic dimensions and cutout transparency. The Chromium suite includes the local design manual.

Chromium inspected 36 page states at each of 1440 × 900, 820 × 1180 and 390 × 844, including all 11 current products, the two archival products, editorial pages, empty states and missing-page recovery. All 57 gallery selections per viewport decoded. The probe also checked six representative routes at 320 px. The captured states had zero horizontal overflows or page errors, and 105 internal link targets resolved as expected, including the skip link on the intentional 404. Desktop and phone axe runs reported zero violations in the selected WCAG rules. Keyboard checks exercised both exhibitions, all nine construction topics, active navigation, focus restoration and reduced-motion states. Browser emulation and automated axe results cover only part of physical-device and accessibility verification. [Browser evidence](browser-summary.json)

## Current production performance

Lighthouse 13.6.0 and headless Chrome 158 measured three fresh navigations per route and profile after warming the local optimizer. The mobile lab medians are below. Desktop scored 100 on all nine runs. The mobile measurements describe the local throttled build. Hosted latency and field interaction metrics remain unmeasured. [Method](../../../review/engineering-quality.md) · [18 raw observations](lighthouse.jsonl)

| Route                    | Mobile score | Mobile LCP | Mobile CLS | Mobile transfer | Mobile JavaScript |
| ------------------------ | -----------: | ---------: | ---------: | --------------: | ----------------: |
| Home                     |          100 |     1.21 s |      0.000 |         347 KiB |           170 KiB |
| Watches                  |           93 |     3.16 s |      0.000 |         372 KiB |           170 KiB |
| Populated guest checkout |           93 |     3.27 s |      0.000 |         329 KiB |           218 KiB |

## Screenshot index

The screenshots were captured from the running build during this audit. The desktop, tablet and phone files use the viewport sizes above. Stage and product evidence can be cropped to the inspected element. Bag and checkout use fictional demo state. Images were encoded as WebP for the portfolio.

| Capture group               | Source route and state                                                                                                                       |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Arrival, Bloom and Aperture | `/`, `/collections/bloom` in radial and Verdant focus, and `/collections/aperture` in Watch and Dial detail                                  |
| Watches and product images  | `/timepieces` with an additional Cobalt hover, `/timepieces/aperture-nocturne`, and Verdant’s front and angle on `/timepieces/bloom-verdant` |
| Craftsmanship and Journal   | `/craftsmanship?collection=aperture` and `/journal`                                                                                          |
| Bag, review and receipt     | `/bag`, `/checkout?step=review`, and `/checkout/confirmation` after the demo submission                                                      |

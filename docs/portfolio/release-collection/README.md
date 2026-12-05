# Valtier portfolio collection

Fresh captures from the local production build on `main`, based on commit `c4b5a1f0af34341b153f3d8fbd1f1e2aebd175b5` with the working-tree lettering and performance changes recorded in the [source manifest](evidence/source-build.json). The storefront and media remain local. The watches are generated concept imagery and checkout is simulated.

[Local acceptance and performance](acceptance.md) · [Watch-by-watch photography audit](photography-audit.md) · [Portfolio media manifest](evidence/portfolio-media.json)

## Stills

| Experience                    | Captures                                                                                                                                                                                                                                 |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand Arrival                 | [Desktop](stills/arrival-desktop.webp) · [Phone](stills/arrival-phone.webp)                                                                                                                                                              |
| Bloom six-watch radial        | [Desktop](stills/bloom-radial-desktop.webp) · [Phone](stills/bloom-radial-phone.webp)                                                                                                                                                    |
| Aperture optical viewer       | [Desktop](stills/aperture-desktop.webp) · [Phone](stills/aperture-phone.webp)                                                                                                                                                            |
| Comparison and product detail | [Watches](stills/watches-desktop.webp) · [Bloom Verdant](stills/verdant-desktop.webp) · [Verdant front detail](stills/verdant-corrected-front.webp) · [Nocturne on phone](stills/nocturne-phone.webp)                                    |
| Editorial and commerce        | [Tablet Craftsmanship](stills/craftsmanship-tablet.webp) · [Phone bag](stills/bag-phone.webp) · [Guest details](stills/checkout-details-phone.webp) · [Review](stills/checkout-review-phone.webp) · [Receipt](stills/receipt-phone.webp) |

## Recordings

- [Arrival into Bloom](recordings/arrival-to-bloom.mp4) follows the collection entry point, selects Verdant and uses Escape to reverse into the six-watch radial.
- [Aperture’s lens](recordings/aperture-optical-viewer.mp4) changes edition, moves into the dial detail and reveals the caseback.
- [Mobile demo order](recordings/mobile-demo-order.mp4) follows a prefilled test bag through fictional contact details, delivery, review and confirmation.

Chromium captured the desktop, tablet and phone stills at 1440 × 900, 820 × 1180 and 390 × 844. Stills use WebP and are cropped to the viewport or inspected gallery. Recordings use actual browser interactions at 1280 × 800 or 390 × 844, encoded as H.264 MP4. The phone recording starts with two Bloom Amaranth watches and one Aperture Nocturne in its local test bag.

## Engineering highlights

- Bloom’s six images animate together and reverse the same timelines at twice the playback rate. Aperture holds the departing image until the incoming source has loaded. Keyboard and reduced-motion paths retain the same choices.
- Next.js App Router and TypeScript deliver one catalogue model for both collections. Product imagery uses per-view dimensions, focal points and responsive sizing. The comparison grid requests smaller sources based on the displayed silhouette and prioritizes its first two watches.
- Checkout retains the heading during bag hydration and uses Zod Mini for validation. React Hook Form keeps the guest information in memory. The CAD $26,696.25 mixed order uses shared integer-cent totals, with only non-personal receipt fields surviving a refresh.

## Photography and provenance

The [Bloom](evidence/bloom-view-audit.webp) and [Aperture](evidence/aperture-view-audit.webp) contact sheets show all 49 public product-gallery views. The [gallery inventory](evidence/gallery-sources.json) maps each displayed role to the exact served source and its SHA-256 digest.

The Bloom media manifest now points to five versioned WebPs. ImageGen used the existing photographs as edit references. Front edits for Verdant, Ivory and Midnight requested a centred `BLOOM` in place of `CONTOUR` directly above `AUTOMATIC`, preserving the portrait crop, case, crown, bracelet, dial texture, `VALTIER` and the date at three o’clock. Ivory and Verdant’s editorial three-quarter edits requested the same substitution in the original perspective and lighting. All five prompts required people-free scenes and reflections. The exports use the existing intrinsic dimensions. The original files remain available for provenance and legacy paths. The four browser-tinted finishes share the corrected Ivory and Midnight fronts.

The gallery comparison checks family lettering, date placement, case silhouette, bracelet or strap, visible material colour and movement details. Phase 8B still tracks dedicated untinted masters and matched macro, side and reverse photography. [Production photo brief](../../visual-assets.md)

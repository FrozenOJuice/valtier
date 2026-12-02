# Valtier — Contour imagery (Phase 2 draft)

This pack contains 14 product views and 8 campaign/editorial views, plus three reference boards. All imagery is AI-generated; some web assets are crops from larger images. Nothing is a photograph of a manufactured watch.

Copy `public/` into the Valtier repository, merging rather than overwriting unrelated assets. Copy `docs/contour-asset-manifest.json` and the reference boards into the repository documentation. Use the manifest to wire intrinsic dimensions and descriptive alt text into the catalogue. Paths follow the existing photography brief.

The portrait and on-wrist studies were retired in Phase 4 and moved into the internal reference archive. Future visual work follows the [permanent people-free standard](docs/visual-assets.md).

## Design decisions

- Contour uses the 3 o’clock date window and four textured dial colours. The selected matching front series is the working master, not the earlier 6 o’clock concept.
- No baked-in campaign headings in the public assets; keep copy in the interface.
- WebP outputs preserve the available native crop dimensions; no artificial upscaling.
- Product views should be referenced through a replaceable media manifest rather than hard-coded across pages.

## Limitations / review

- Front and angled images are usable design drafts but do not meet the 1600×2000 master target. Angled views contain occasional variations in dial texture, wordmarks, and geometry. Some alternate imagery contains origin text that was not part of the approved design. Do not make a real manufacturing-origin claim.
- Macro, side profile, caseback, lifestyle and some editorial images are crops, not full-resolution independent shots. The caseback has malformed engraving. These assets are for prototyping, not final luxury-retail presentation.
- The mobile hero is a derivative crop; the desktop hero is an alternate standalone Ivory render.
- Keep a clear fictional portfolio/demo disclosure on the site. Do not claim the generated movement is an actual manufactured caliber.
- Replace the temporary and inconsistent views before portfolio launch. Test every crop in its actual layout, especially on mobile.

The manifest distinguishes selected drafts from temporary crops and records intrinsic dimensions, alt text, source, and notes. Focal points are provisional crop-center defaults.

Phase 5 uses these drafts in fullscreen product galleries and interactive construction studies. The [final photography list](docs/visual-assets.md#final-product-and-annotation-photography) identifies the missing macros and replacement checks for annotated crops.

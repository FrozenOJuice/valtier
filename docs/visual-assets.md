# Visual asset brief

The supplied front series sets the working Bloom geometry. Preserve the 39 mm case, integrated bracelet, applied indices and date window at **3 o’clock** in every view. The current web photographs are generated concept artwork. The current front masters and editorial obliques carry the Bloom inscription. The [portfolio photography audit](portfolio/release-collection/photography-audit.md) records the live gallery sources and remaining inconsistencies. The internal manual uses a separate schematic at `src/app/design-system/dial-study.webp`.

## Bloom colour studies

Bloom includes Ivory, Azure, Verdant, Aureline, Rose and Amaranth. Azure, Aureline, Rose and Amaranth use masked tint treatments of the existing people-free photographs. Replace these with matched front, angle and macro masters for the actual finishes before production art approval. The mask currently follows each reference view and the front silhouette supports the radial composition and catalogue. Preserve its alignment or provide transparent exports. Midnight and Graphite photographs remain available on their original product routes.

The product galleries use native transparency for the refreshed oblique views and Aperture fronts. Update the matching trace in `src/data/media/watch-outlines.ts` when replacing an older masked crop, or remove the trace when a transparent master supplies the watch edge. Bloom’s Side view uses a shared transparent draft showing the case, crown, bracelet and clasp across all finishes. See the [image refinement pass](review/image-refinement.md) for the new draft masters and remaining work.

<details>
<summary>Bloom full side profile generation prompt</summary>

The built-in ImageGen tool used the cropped Bloom side profile and Ivory angle photograph as references.

> Create a single photorealistic transparent-background catalog cutout of the Valtier Bloom integrated steel watch in a true crown-side profile, showing the ENTIRE watch. Reference image 1 is the geometry and brushed steel finish of the thin crown-side flank, low sapphire and signed crown. Reference image 2 is the exact style, taper, and solid links of its integrated bracelet. Show the watch rotated onto its side, flange and crown facing the camera head on, dial effectively edge-on, case horizontally level at the top, and both runs of the connected bracelet curving down to meet at the clasp, making a complete, mechanically plausible oval loop with an empty, genuinely transparent opening. Frame the entire loop with generous clear padding above, below, and to either side. Every bracelet link and the bottom clasp must be inside the frame. Match the precise facets and brushing of the reference steel, a single small V on the crown, clean optical edges and restrained studio lighting. Square canvas, one watch, alpha transparency both around the watch and inside the loop. Completely people-free, no props, no plinth, no text outside the crown, no ground shadow.

</details>

## Permanent people-free photography standard

Frame only the watch, materials, architecture and unheld tools. Exclude people, faces, fingers, wrists, skin, human silhouettes, shadows and reflections throughout the master and every crop. Inspect polished steel, sapphire and background reflections at full resolution.

The retired `portrait` and `on-wrist` entries, original contact boards and historical Phase 3 screenshots remain internal. The live registry excludes archived sources. Only commission a still life for a defined placement.

## Prioritized production checklist

Dimensions below are minimum **master pixels**, before web compression. These are production targets chosen for responsive crops and gallery enlargement. Priorities reflect the impact of an inaccurate or soft image on a purchase decision. The [manifest](bloom-asset-manifest.json) records the exact files, intrinsic sizes, focal points and draft status. The [source pack notes](../README-ASSETS.md) record provenance.

| Priority | Shot and current source       | Exact placements                                                                        | Required composition and master                                                                                                                                                                                  |
| -------- | ----------------------------- | --------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| P0       | Six front and oblique masters | Bloom petals, exhibition, catalogue hover, product gallery, wishlist, bag and summaries | 2400 × 3000 per angle and finish. Match watch scale, bracelet endpoints, crown clearance and hand positions. Supply registered transparent fronts for the freestanding watch stage and radial selection.         |
| P0       | Six dial macros               | Product Dial view and zoom, Craftsmanship dial optic, surface essay and home diptych    | 2000 × 2000 per finish. Keep relief, indices and the 3 o’clock aperture legible at 2×. Match lighting across the pair of archival dials used in the essay.                                                       |
| P1       | Side profile and crystal      | Our Story opening, homepage diptych, Case and Crystal optical studies                   | 2600 × 1600 profile showing the complete flank, crown and first links. Separate 2000 × 2000 sapphire edge frame with a controlled highlight. Centre the relevant construction details within a square safe area. |
| P1       | Bracelet and crown            | Construction viewer, Our Story, Journal, design and bracelet essays                     | 2400 × 1800 bracelet joint with clear grain and seams. Deliver a separate 2000 × 2000 crown master that shows the ridge and date axis. The new 1448 × 1086 and 1254 × 1254 drafts cover the current layouts.     |
| P1       | Exhibition back and movement  | Movement optic, mechanics essay cover, Journal index                                    | 2400 × 1800 rear view preserving rotor and caseback edge, plus 2400 × 1600 unheld-tool still life for the essay. Keep labels illustrative until the hardware is approved.                                        |
| P2       | Editorial obliques            | Journal index, design and bracelet essay openings, Our Story margin                     | 3000 × 2000 horizontal Graphite and Verdant views with space around the shoulder and first joint. Retain archival Midnight and Graphite front and macro references for historical essays and saved selections.   |

## Delivery and acceptance

- Approve a contact sheet of all six finishes together. Use diffused directional light and a neutral colour reference. Check the logo, date, hands, bracelet links and absence of origin claims at full size.
- Store masters, rights and credits outside the public bundle. Keep public paths grouped by collection and finish or shared shot, preserve semantic asset IDs on replacement, and register distinct new compositions separately.
- Export sRGB WebP or AVIF. Start around 150–350 KB for catalogue views and inspect dark dial relief before reducing quality. Update dimensions, byte count, focal point, descriptive alt text, status and notes together. Keep explicit intrinsic sizes and responsive source sizes.
- After reframing a construction image, check both optical focal points and verify their visible targets and text equivalents. Inspect card, phone, tablet, desktop gallery, editorial lead and small preview treatments before marking a shot approved.

## Aperture source and replacement standards

The built-in image generator produced five edition-specific six-view photographic sheets and two independent Nocturne campaign compositions. The product files live in `public/products/aperture/{edition}/`. Each sheet supplied a front, angle, bridge macro, profile, exhibition back and stone-plinth still. The sheet crops are 504 × 504 WebPs. New 1254 × 1254 studio drafts replace the sheet crops in the primary product views and Nocturne’s dial and caseback views. The desktop and mobile campaign photographs in `public/campaign/aperture/` are 1536 × 1024 and 1024 × 1536.

The prompts specified a 40 mm round case, faceted lugs, open automatic mechanism, split diagonal bridges, applied baton markers and a leather strap. Each edition used its catalogue material, bridge finish and strap colour. The campaign brief placed Nocturne on obsidian with platinum edge lighting, violet reflections and separate portrait and landscape framing. All prompts excluded people, human reflections and lettering.

For approval, replace the five sets with matched individual 2000 × 2000 masters, including an enlarged reverse and verified wheel and bridge geometry for each edition. Current views support the gallery but show limited detail at 2× zoom. The campaign and catalogue were rendered separately and minor bridge and lug details vary. Treat the mechanism as an illustration. Keep the original Bloom tint replacements open.

The homepage’s social share image uses `public/campaign/brand/landscape.webp`, a people-free photograph pairing Ivory and Nocturne on staggered violet glass. The site’s Arrival uses the typographic wordmark. Portrait and earlier Arrival studies remain source material in the same directory. Historical Bloom gallery masters still contain the original dial inscription and require replacement.

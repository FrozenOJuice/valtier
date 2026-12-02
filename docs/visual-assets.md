# Visual asset brief

The dark dial study in `public/brand/dial-study.webp` is original schematic brand artwork for the manual. Its geometry illustrates the editorial direction. The supplied front series defines the working geometry, including the approved date window at 3 o’clock. Web imagery is generated concept artwork.

## Shot list

| View                 | Coverage                                                                           | Delivery and crop                                      |
| -------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------ |
| Front                | All four variants, identical camera position, hand position and bracelet alignment | 4:5, centred, at least 1600 × 2000 master pixels       |
| Three-quarter        | Each finish, showing bezel, crystal and first bracelet links                       | 4:5 with room around the crown                         |
| Dial macro           | Each finish, revealing texture, applied indices and date                           | 1:1, at least 1600 px square                           |
| Profile and caseback | Shared when hardware matches, including the exhibition back                        | 4:3, at least 2000 × 1500                              |
| Editorial still life | Selected watches with natural materials, architecture or tools                     | Landscape 3:2 and separately directed mobile 4:5 crops |

Use diffused directional light, controlled highlights and a neutral colour reference. Preserve the distinction between satin brushing and polished edges. Match exposure and white balance across variants. Keep reflective surfaces clean and allow dark dials to retain texture. Reserve negative space in editorial compositions after the intended placement is known.

## Organisation and delivery

- Put reference material in `docs/references/` when supplied. Keep source photography, layered retouching files, usage rights and photographer credits with the production masters outside the public bundle.
- Store approved web assets under `public/products/contour/<variant-id>/`. Use `shared/` for identical hardware views. Example destination: `public/products/contour/verdant/contour-verdant-dial-macro.webp`.
- Export sRGB WebP or AVIF. Compare detail at 1× and 2× on an actual phone. A practical first target is 150–350 KB for catalogue views; let dial texture determine the final compression.
- Record intrinsic dimensions, aspect ratio, focal point and alt text per view when wiring assets into the catalogue. Describe visible differences, for example “Contour Verdant, front view with green textured dial and integrated steel bracelet.”
- Use Next Image with explicit dimensions or a reserved aspect ratio, responsive sizes and appropriate mobile crops. Prioritise only the principal image. Use empty alt text for decorative artwork whose meaning is already conveyed nearby.

## Phase 3 placement and replacement list

The [manifest](contour-asset-manifest.json) records the status, source and replacement note for each of the 22 assets. See the [source pack notes](../README-ASSETS.md) for provenance. Reference boards belong in documentation. Use the separate artwork files on the storefront.

| Placement             | Current treatment                                                                                                                                                                  | Final polish                                                                                                                                                                     |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Campaign              | Split landscape composition and separate portrait source at 42 rem and below. The portrait focal point keeps the dial near the upper third.                                        | Commission a dedicated mobile composition and align the alternate hero’s texture and lettering with the approved front series. Remove unapproved origin text baked into artwork. |
| Collection            | Matched fronts in a fixed 4:5 frame. Product galleries offer angled views and dial crops at fit size and 2× zoom.                                                                  | Replace undersized masters, reconcile angular geometry and lettering, and acquire independent high-resolution macros.                                                            |
| Craftsmanship         | The homepage uses selected details. The explorer adds finish-specific dial and crystal views, shared case, bracelet and crown photographs, and a labelled illustrative rear study. | Limit the draft profile and caseback to technical studies. Replace the cropped profile and malformed engraving before using either in a campaign.                                |
| Journal and Our Story | The editorial routes reuse product views, the campaign image, paired dials and small captioned studies.                                                                            | Replace the detail and terrace crops with independent, people-free masters. Retire the original portrait and on-wrist compositions.                                              |

Check the day/date aperture position, dial texture, logo, indices, bracelet links and crown against the approved front at every replacement. Update native dimensions, focal point, alt text, byte count, status and notes together. Keep the semantic asset ID stable. Never infer manufacturing origin from lettering in a render.

## Permanent people-free photography standard

All product, campaign, editorial and lifestyle imagery must be free of people. This includes faces, hands, partial bodies, models, on-wrist views, silhouettes and visible human reflections. Compose still lifes with watches, materials, tools or architecture. Inspect the whole frame and intended responsive crops before publishing replacement artwork.

The original portrait and on-wrist studies are archived in `docs/references/retired/`. Their manifest entries carry the status `retired-people`, and the storefront registry only serves files in `public/`. Replace both with original people-free still lifes during final polish. The three supplied contact boards and historical Phase 3 review captures also contain these earlier compositions. Keep those historical references internal. Future reference boards and review imagery must follow the current standard.

## Final product and annotation photography

- Deliver matching high-resolution fronts, three-quarter views and independent dial macros for all four finishes. Review wordmark, applied indices, hands, three o’clock aperture and colour at fullscreen zoom.
- Supply a dedicated sapphire edge/reflection study, a brushed and polished case flank, a crown close-up and an articulated bracelet detail. Shared hardware photographs should show a neutral or clearly identified dial. The current crown close-up is Ivory.
- Supply an accurate exhibition-back view showing the rotor and a readable, approved engraving. The present study illustrates automatic winding. The assigned catalogue references VT-C39-01 through VT-C39-04 are fictional portfolio identifiers.
- After a crop changes, adjust both percentage coordinates in its study. Check the marker alignment against the image at desktop and mobile sizes and confirm the wording describes what each point shows.

## Phase 8 editorial photography

| Placement                              | Current source                                                                                           | Replacement direction                                                                                                                                                                                                   |
| -------------------------------------- | -------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Our Story cover and closing still life | Upper crop of the Ivory landscape campaign, matched Ivory front on phones and small Verdant terrace crop | Deliver a wide composition with quiet space on the left for live type, plus a phone crop with the whole case visible. Produce a separate Verdant still life with neutral objects.                                       |
| Journal lead and design essay          | Graphite three-quarter view and Ivory crown crop                                                         | Deliver matching landscape and portrait Graphite frames plus a clean, independent three o’clock crown/date detail. Keep the shoulders and first bracelet link visible in both frames.                                   |
| Dial finishing                         | Paired 530 px Ivory and Midnight macros                                                                  | Supply independently captured 1:1 masters at least 1600 px square with matching scale, exposure and orientation. Show the relief between indices, the edge of an applied marker and the approved date position.         |
| Automatic movements                    | 390 × 222 illustrative bench scene and temporary rear illustration                                       | Supply a clear tabletop still life of movement and tools, plus an approved exhibition-back view with accurate rotor geometry and readable engraving. Verify component labels before replacing the illustrative caption. |
| Integrated bracelet                    | Verdant three-quarter view and 388 × 291 link crop                                                       | Deliver an oblique view centred on the first articulated joint, a side view of the bend and a full-resolution brushed/polished link detail under directional light.                                                     |

All replacements follow the permanent people-free requirement, including human reflections in polished steel. Keep semantic asset IDs, update dimensions, alt text and focal points, then check the Journal index, article openings, captions, social metadata where applicable and linked photographic studies at all three review widths.

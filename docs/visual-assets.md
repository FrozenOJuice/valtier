# Visual asset brief

The dark dial study in `public/brand/dial-study.webp` is original schematic brand artwork for the manual. Its geometry illustrates the editorial direction. Product photography awaits approved Contour geometry and finishes.

## Shot list

| View                 | Coverage                                                                           | Delivery and crop                                      |
| -------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------ |
| Front                | All four variants, identical camera position, hand position and bracelet alignment | 4:5, centred, at least 1600 × 2000 master pixels       |
| Three-quarter        | Each finish, showing bezel, crystal and first bracelet links                       | 4:5 with room around the crown                         |
| Dial macro           | Each finish, revealing texture, applied indices and date                           | 1:1, at least 1600 px square                           |
| Profile and caseback | Shared when hardware matches, including the exhibition back                        | 4:3, at least 2000 × 1500                              |
| Editorial and wrist  | Selected watches in natural material and on-wrist settings                         | Landscape 3:2 and separately directed mobile 4:5 crops |

Use diffused directional light, controlled highlights and a neutral colour reference. Preserve the distinction between satin brushing and polished edges. Match exposure and white balance across variants. Keep reflective surfaces clean and allow dark dials to retain texture. Reserve negative space in editorial compositions after the intended placement is known.

## Organisation and delivery

- Put reference material in `docs/references/` when supplied. Keep source photography, layered retouching files, usage rights and photographer credits with the production masters outside the public bundle.
- Store approved web assets under `public/products/contour/<variant-id>/`. Use `shared/` for identical hardware views. Example destination: `public/products/contour/verdant/contour-verdant-dial-macro.webp`.
- Export sRGB WebP or AVIF. Compare detail at 1× and 2× on an actual phone. A practical first target is 150–350 KB for catalogue views; let dial texture determine the final compression.
- Record intrinsic dimensions, aspect ratio, focal point and alt text per view when wiring assets into the catalogue. Describe visible differences, for example “Contour Verdant, front view with green textured dial and integrated steel bracelet.”
- Use Next Image with explicit dimensions or a reserved aspect ratio, responsive sizes and appropriate mobile crops. Prioritise only the principal image. Use empty alt text for decorative artwork whose meaning is already conveyed nearby.

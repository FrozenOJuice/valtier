# UI standards

## Colour and type

| Token     | Value   | Role                                    |
| --------- | ------- | --------------------------------------- |
| Ivory     | #F4F0E9 | Page surface and light text             |
| Limestone | #D8D0C3 | Secondary surfaces and restrained fills |
| Silver    | #A6A7A5 | Metallic detail                         |
| Bronze    | #918477 | Rules, borders and mechanical detail    |
| Charcoal  | #292824 | Primary text and actions                |

Use the semantic muted, focus, rule and error tokens for interface states. Keep small copy dark on light surfaces. Pair Instrument Serif regular and italic for editorial type with Inter for reading and controls. Both families ship locally. Use monospace for technical values such as hex codes. Body copy starts at 1 rem and secondary metadata at 0.75 rem.

## Layout

Tokens live in `src/styles/tokens.css`. A 4 px base unit supports the 4, 8, 12, 16, 24, 32, 48 and 64 px spacing steps at default font size. The shared frame has fluid gutters and a 90 rem maximum width. Allow type to scale with browser settings. The preview adapts at 48 rem and 38 rem, stacking specimens and retaining all controls on narrow screens.

## Interaction and accessibility

Use semantic headings, native links and buttons, persistent field labels and visible keyboard focus. Aim for WCAG 2.2 AA, including 4.5:1 contrast for ordinary text and 3:1 for large text and meaningful control boundaries. Aim for 44 px touch controls. Keep helper text available without hover. Communicate selection and errors through text or shape as well as colour.

Native radio groups support arrow keys. Native modal dialogs contain focus, support Escape and restore focus to their trigger. Link validation errors to their input. Announce copy and form outcomes through a live region.

Use 140 ms transitions for local feedback. The email example uses Motion for a short confirmation fade. Respect reduced-motion preferences in CSS and Motion. Keep browsing, reading and navigation immediate.

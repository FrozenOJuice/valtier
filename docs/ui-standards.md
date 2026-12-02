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

## Storefront compositions

The main campaign pairs live type with an unobstructed watch image. At phone widths the portrait source leads, followed by the headline and discovery action. Four dial views share scale and framing for comparison. Smaller editorial crops run as an inset photo essay with captions. The storefront has a shared header and footer; the internal manual retains its own navigation.

The sticky header links to Timepieces, Craftsmanship, Journal and Our Story. At compact widths the same destinations move into a modal menu. Escape dismisses panels and restores trigger focus. Following a menu link moves focus to its section. Heart controls expose saved state with a pressed attribute and a filled outline. Material notes use native disclosures. Storefront motion is limited to the shared short feedback transitions and respects reduced motion.

## Catalogue and collections

Lead catalogue pages with upright Instrument Serif titles and use italics sparingly in editorial headlines. The catalogue gives the grid priority; a collection can introduce its materials and specifications in a short photographic cover.

Use consistent 4:5 product frames. Hovering with a mouse or focusing a card with the keyboard reveals the angled view. Touch users can open the product page and select the Angle thumbnail. Keep the wishlist button separate from the product link. Label colour swatches in text and indicate selection with a stronger edge. Only show filters that distinguish products in the current scope. Respect reduced motion for the image transition.

## Product inspection and purchase

Present the name, reference, price, dial choice and purchase action together. Give each dial swatch a named link and identify the current page. On phones, repeat the purchase action in a fixed bar after the inline controls have scrolled above the sticky header.

Show the complete watch in a reserved image frame. Give each thumbnail a label and a pressed state. In fullscreen, use Previous and Next or the horizontal arrow keys to change images at fit size. At 2×, use touch, a trackpad or the focused viewport’s arrow keys to pan. Escape closes the viewer and restores focus.

Provide each photographic point with a numbered button, a text equivalent and an announced description. Keep the full image visible so the markers stay on their subjects. Honour reduced motion for both chapter changes and catalogue transitions.

## Bag, wishlist and checkout

Use a separate line for each finish with its image, reference, quantity, unit price and line total. Quantity controls and named remove actions remain operable by keyboard. Announce changes in a polite status region and show the combined quantity on the bag control. The internal manual includes a working quantity specimen.

Keep checkout labels visible, associate inline errors with their fields and focus the first invalid control. Each step has a named heading, a current-step indicator and a route back to completed steps. Use native autofill tokens for contact and Canadian shipping fields. Ask visitors to use fictional details. The demo payment selection collects no credentials.

Show CAD values with two decimals in transaction summaries. Keep subtotal, delivery, demo tax and total in reading order. Place the final submission action directly beneath the total. On narrow screens the summary follows the form in a single column.

## Editorial pages

Use the display serif for headlines and pull quotes, and the existing sans serif for article text and photographic captions. Keep body paragraphs within a comfortable reading measure. The story cover uses the upper part of the landscape campaign and keeps its title in the negative space to the left of the dial. Phones use the matched Ivory front, with the title on its own ivory surface above the image.

Choose the opening to suit the subject. A portrait shows the complete design, paired dial crops support comparison, and a small bench study gives the mechanical essay a quieter opening. Keep temporary macro crops within their useful scale. Captions explain what to look for. A pull quote repeats an excerpt visually and is hidden from assistive technology so the passage is read once.

Give each article one headline, a publication line, chapter headings, related reading and a named link to its timepiece. Navigation and explanatory material remain available without animation or hover. Keep the enlarged study buttons and equivalent text controls in the craftsmanship guide.

## Storefront continuity

Align the header, discovery grids, product spread and editorial frames to the shared outer measure and storefront gutter. Narrower text and transaction columns keep their own reading widths. Scope display headlines to their composition so utility headings retain their assigned size.

Mark the active navigation section, including the parent of a collection, product or article. Give phone header actions a 44 px target. Keep the drawer heading, dismissal and primary action in view while the result list scrolls. When removing a line, move keyboard focus to a neighbouring product or the drawer heading. Honour reduced motion on entry.

Lead a phone product page with the reference, name and CAD price before the photograph. Label each dial swatch and put specifications directly after the purchase area. In the reading column, omit repeated pull quotes when they would sit immediately beneath their source paragraph.

Account for the sticky header when scrolling focused elements into view, and leave room below focus when the mobile purchase bar is visible. A dismissed gallery returns focus to the button that opened it, including pointer activation in WebKit. Search result photographs alongside a spoken watch name can use empty alternative text. Reserve the first screen of a transaction while local selections restore.

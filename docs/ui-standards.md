# UI standards

## Colour and type

| Token    | Value   | Role                            |
| -------- | ------- | ------------------------------- |
| Platinum | #F2F4F8 | Primary field and reversed type |
| Mist     | #DDE2EC | Silver surfaces                 |
| Silver   | #A8B2C5 | Metallic detail                 |
| Cobalt   | #263EC3 | Active navigation and focus     |
| Graphite | #141A29 | Type and transaction summaries  |

Use Inter for display titles, finish names, controls and body text. Instrument Serif gives essays, the collection signature and close-reading notes a distinct voice. Both families ship locally. Use monospace for technical values such as hex codes. Body copy starts at 1 rem and secondary metadata at 0.75 rem.

## Layout

Tokens live in `src/styles/tokens.css`. A 4 px base unit supports the 4, 8, 12, 16, 24, 32, 48 and 64 px spacing steps at default font size. The shared frame has fluid gutters and a 90 rem maximum width. Allow type to scale with browser settings. The preview adapts at 48 rem and 38 rem, stacking specimens and retaining all controls on narrow screens.

## Interaction and accessibility

Use semantic headings, native links and buttons, persistent field labels and visible keyboard focus. Aim for WCAG 2.2 AA, including 4.5:1 contrast for ordinary text and 3:1 for large text and meaningful control boundaries. Aim for 44 px touch controls. Keep helper text available without hover. Communicate selection and errors through text or shape as well as colour.

Native radio groups support arrow keys. Native modal dialogs contain focus, support Escape and restore focus to their trigger. Link validation errors to their input. Announce copy and form outcomes through a live region.

Use 140–240 ms transitions for local feedback with `--ease-interface`. Change colour, underline or lift an object slightly on hover and keyboard focus. Keep the frame, product name and controls anchored during an image or finish change. A deliberate exhibition transition can take longer when the choreography explains where the product went. Bloom opens in 600 ms and returns in 300 ms. Aperture uses a short lens push for the dial and an in-place focus transition for the rear photograph. Routine reading, selection and purchase actions respond immediately. Respect reduced motion in CSS and Motion.

Give a successful add a brief lift at the bag icon and a save a small burst at the heart. Keep the bag count, filled heart and accessible confirmation immediate, including with reduced motion enabled.

Keep shopping confirmations in a screen-reader live region and reflect the change in the corresponding control or list.

## Storefront compositions

Keep homepage collection previews free of prices. Show prices in the shopping and dedicated collection experiences.

Arrival introduces the wordmark and one collection entry point. Bloom’s radial watches are local preview controls. Selecting one rotates the group, brings the adjacent watches into view and reveals the Shop link. Preserve the coordinated forward motion and fast return. Aperture holds a single photograph inside its optical frame. An edition change may move the photograph and ring, while a view change keeps its position stable.

Use the homepage and product pages as the visual reference for the rest of the store. Give each screen one clear subject. Use cool silver fields for objects and editorial work, graphite for instruments and summaries, and colour sparingly for the object or selected state. Keep the scale confident while holding actions close to the content they affect. Prefer the owner-approved watch cutouts for shopping and reserve full photographic crops for editorial context.

The mandatory [wayfinding standards and control audit](review/wayfinding.md) govern the shared header, route hierarchy, overlays and purchase flows. Desktop and mobile share the same destinations. Keep the active department visible and restore keyboard focus on dismissal.

## Catalogue and collections

Watches is the single searchable inventory. Group search, collection choices and sort in a left rail that stays below the desktop header while results scroll. Place the same controls immediately above results on smaller screens. Use one row or list for All watches and the available collections. Search covers names, finishes and materials. Preserve the query, originating watch and scroll position through product inspection.

Carry the header search query into Watches when opening its results. Give search fields a 44 px clear button when they contain text and return focus to the field after clearing.

Maintain a stable comparison frame within each grid. Watches can reveal the angled view on desktop hover or keyboard focus. Related watches use a consistent front cutout with a small lift and scale on hover. Touch users open the product page to inspect another view. Keep the wishlist control separate from the product link. Label finishes in text and indicate selection with a stronger edge. Use the shared dropdown for sorting and other single-select lists that need a compact control. Match the [select-only combobox pattern](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/) for keyboard and focus behaviour.

## Product inspection and purchase

Place the name next to the watch and group the price, finish and purchase action together. Put the reference number in the specifications. Scroll smoothly to the specifications unless reduced motion is enabled. Give each finish a named link and identify the current page. On phones, repeat the purchase action in a fixed bar after the inline controls have scrolled above the sticky header.

Show the complete watch in a reserved image frame. Order the available views Front, Angle, Side, Dial and Caseback. Give each thumbnail a label and pressed state. Selecting a thumbnail updates the photograph inline. Use transparent masters or source-specific outlines so photo backdrops stay out of the shopping view.

Give each optical study named part and detail controls and an announced description. Preserve both choices when returning from a related essay. Honour reduced motion for both chapter changes and catalogue transitions.

## Bag, wishlist and checkout

Keep the Wishlist heading clear. Give each saved watch one linked front photograph and title, a readable price, and a separate action row with Add to bag and Remove. The product name identifies the finish. Keep reference numbers and quantities in the shopping bag, where they support order review.

Give each bag item a linked front photograph and title, with its reference and unit price beside the title. Stack Move to wishlist and Remove at the top right, alongside the product details. Use labelled heart and trash buttons on wide cards and keep accessible names when the icons stand alone on compact cards. Pair the quantity control with the item total in the row below. Keep the heading and summary free of repeated item counts. Announce quantity changes within the control and show the combined quantity in the header badge. The internal manual shows the quantity control and badge working together.

Keep checkout labels visible, associate inline errors with their fields and focus the first invalid control. Give Details and Review distinct page headings and a two-step progress indicator. Group contact, shipping, delivery and payment in the form. Give review one Edit details action next to the information it changes. Opt the demo checkout out of browser autofill. Offer fictional contact and shipping information through Fill demo details. The demo payment selection collects no credentials.

Show CAD values with two decimals in transaction summaries. Keep subtotal, delivery, demo tax and total in reading order. Place the final submission action directly beneath the total. On narrow screens the summary follows the form in a single column. On confirmation, prioritize the order reference and demo total alongside a clear statement that the order produced no charge or shipment.

## Editorial pages

Use Inter for the Journal masthead, lead story and article headlines. Use Instrument Serif for chapter headings and pull quotes. Feature one lead essay and give the rest a compact index with a thumbnail, subject and short description. Keep the article's chapter links beside its reading column on wide screens. Our Story opens with the complete Bloom profile and pairs each collection's design notes with its photograph and Journal link.

Choose the opening to suit the subject. A portrait shows the complete design, paired dial crops support comparison, and a small bench study gives the mechanical essay a quieter opening. Keep temporary macro crops within their useful scale. Captions explain what to look for. A pull quote repeats an excerpt visually and is hidden from assistive technology so the passage is read once.

Give each article one headline, a publication line, chapter headings, related reading and a named link to its timepiece. Navigation and explanatory material remain available without animation or hover. In Craftsmanship, place the part selector above the photographic viewer and group detail buttons with their explanation.

## Storefront continuity

Align the header, discovery grids, product spread and editorial frames to the shared outer measure and storefront gutter. Narrower text and transaction columns keep their own reading widths. Scope display headlines to their composition so utility headings retain their assigned size.

Mark the active navigation section, including the parent of a collection, product or article. Give phone header actions a 44 px target. Keep drawer headings, dismissal, search and the results action visible while the list scrolls. Use destination names for links, clear verbs for controls and a strong primary action when a choice commits the next step. Reserve direction marks for meaningful movement cues. Leave decorative counters, generic promotional labels and repeated actions out of the layout. When removing a line, move keyboard focus to a neighbouring product or the page heading.

Use the same product page layout across collections. Present the reference number with the specifications and use named finish controls with a visible selected state. Keep related photographs on the same front view for comparison. In the reading column, omit repeated pull quotes when they would sit immediately beneath their source paragraph.

Account for the sticky header when scrolling focused elements into view, and leave room below focus when the mobile purchase bar is visible. Search result photographs alongside a spoken watch name can use empty alternative text. Reserve the first screen of a transaction while local selections restore.

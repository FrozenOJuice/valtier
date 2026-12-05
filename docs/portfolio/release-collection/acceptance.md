# Local release follow-up

**Conditional GO for portfolio release.** The branding mismatch in the active Bloom galleries is corrected, and the latest local build is available at <http://127.0.0.1:3128>. Public release still needs approval of the canonical hostname and deployment, followed by protected Vercel smoke testing. Phase 8B remains open for dedicated art masters. Physical-device and live screen-reader testing remain open.

## Current build checks

- Formatting, lint, strict TypeScript, 26 unit tests, the production build and 96 desktop and mobile Chromium checks passed in `npm run check`.
- The extended Firefox and WebKit run passed 87 of 88 checks. One Firefox assertion timed out waiting for the homepage’s Watches link to navigate under local process contention. That case passed on a single-worker rerun against the same build with a 15-second assertion timeout.
- The live capture pass checked 36 route states at each of three viewport sizes, including populated and empty commerce, editorial and missing states. Every gallery source decoded. There were no browser errors, horizontal overflow or axe violations in the states checked. The checks cover the tested rules and contexts. [Route and gallery evidence](evidence/gallery-sources.json)
- Chromium, Firefox and WebKit passed the targeted 320 px and 390 px checks for reflow, keyboard skip navigation, search focus, Escape dismissal and reduced-motion Bloom focus and return. WebKit used its macOS Option-Tab navigation shortcut. [Narrow keyboard evidence](evidence/narrow-keyboard.json)
- The portfolio recording exercised the mixed order through guest details, express delivery, review and the receipt. The full suite covered validation, browser history, duplicate submission, persistence and verification that personal fields stay out of requests and browser storage.

## Performance changes

The catalogue now sizes the actual visible silhouette separately for portrait Bloom and square Aperture art. It prioritizes the first two cards. Checkout keeps its heading and initial progress layout mounted as the bag loads. The checkout and receipt schemas use Zod Mini with the existing form and shared integer-cent calculations.

Lighthouse 13.6.0 and headless Chrome 158 measured three navigations per route and profile on the same loopback origin. The baseline used the previous accepted production build. Both runs primed the optimizer. Local browser workloads varied between runs, so treat timing changes as lab observations. [Before](evidence/lighthouse-before.jsonl) · [After](evidence/lighthouse-after.jsonl)

| Route              | Mobile score |      Mobile LCP | Mobile transfer | Mobile JavaScript |
| ------------------ | -----------: | --------------: | --------------: | ----------------: |
| Watches            |      98 → 98 | 2.36 s → 2.05 s |   372 → 346 KiB |     170 → 170 KiB |
| Populated checkout |      91 → 99 | 3.36 s → 1.23 s |   329 → 323 KiB |     218 → 212 KiB |

Mobile CLS was zero in all twelve observations. Mobile median total blocking time changed from 79 to 92 ms on Watches and 95 to 118 ms on checkout. Both desktop score medians were 100 before and after. Hosted performance and field interaction metrics remain unmeasured.

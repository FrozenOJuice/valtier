# Phase 8C engineering review

## Benchmark

The comparison uses production builds of the Phase 8A commit `878c07a` and the Phase 8C working tree, the same npm lockfile, Next.js 16.4.6, Node 26.13.1 and the same Apple Silicon host running macOS 27.2.1. Both servers listened on loopback. Lighthouse 13.6.0 drove headless Chrome 158 with its simulated throttling presets. Mobile used a 412 × 823 viewport at 1.75× device scale, slow 4G and 4× CPU slowdown. Desktop used 1350 × 940 at 1× device scale, dense 4G and 1× CPU. The runner warms visible images and fonts on the server before each profile, then Lighthouse resets browser storage and cache for each measured navigation. Each survey uses a single Chrome process per build and measures one page at a time. The performance candidate preceded the final keyboard-only change from a routed skip link to a native fragment link.

Coverage includes all 18 public routes, a real HTTP 404 and the internal manual. Each commerce navigation uses a one-unit Ivory bag, a saved Ivory watch and a fictional receipt where relevant. Checkout is measured at guest contact entry. Later steps are exercised by browser tests. Home, Timepieces and Contour Ivory each have three measured navigations per profile. The route table uses medians on those pages and individual observations elsewhere. Raw observations retain performance, accessibility, best-practices and SEO scores, LCP, CLS, TBT and transferred bytes.

[Download all 104 Lighthouse observations](phase-8c/lighthouse.csv). Values read from baseline to final. LCP is in milliseconds and transfer sizes in the CSV are bytes.

| Route                                        | Mobile performance | Desktop performance |  Mobile LCP |    Mobile CLS |
| -------------------------------------------- | -----------------: | ------------------: | ----------: | ------------: |
| `/`                                          |            92 → 97 |           100 → 100 | 3317 → 2562 | 0.000 → 0.000 |
| `/timepieces`                                |            95 → 96 |           100 → 100 | 2948 → 2796 | 0.000 → 0.000 |
| `/collections/contour`                       |            92 → 96 |           100 → 100 | 3238 → 2820 | 0.000 → 0.000 |
| `/unavailable-timepiece`                     |          100 → 100 |           100 → 100 |   909 → 909 | 0.000 → 0.000 |
| `/bag`                                       |           89 → 100 |           100 → 100 |   912 → 911 | 0.228 → 0.000 |
| `/checkout`                                  |           75 → 100 |           100 → 100 |  3373 → 913 | 0.328 → 0.000 |
| `/checkout/confirmation`                     |            94 → 96 |           100 → 100 | 3013 → 2835 | 0.061 → 0.000 |
| `/craftsmanship`                             |            96 → 97 |           100 → 100 | 2783 → 2647 | 0.000 → 0.000 |
| `/design-system`                             |            82 → 85 |             99 → 99 | 4373 → 4367 | 0.000 → 0.000 |
| `/journal`                                   |            97 → 96 |           100 → 100 | 2502 → 2746 | 0.000 → 0.000 |
| `/journal/the-art-of-dial-finishing`         |            95 → 96 |           100 → 100 | 2939 → 2745 | 0.000 → 0.000 |
| `/journal/the-design-of-contour`             |            98 → 88 |           100 → 100 | 2485 → 2829 | 0.000 → 0.000 |
| `/journal/the-integrated-bracelet`           |            95 → 88 |           100 → 100 | 2988 → 2959 | 0.000 → 0.000 |
| `/journal/understanding-automatic-movements` |            96 → 96 |           100 → 100 | 2796 → 2742 | 0.000 → 0.000 |
| `/our-story`                                 |            94 → 94 |           100 → 100 | 3016 → 3022 | 0.000 → 0.002 |
| `/timepieces/contour-graphite`               |            99 → 98 |           100 → 100 | 2116 → 2070 | 0.000 → 0.000 |
| `/timepieces/contour-ivory`                  |            98 → 97 |           100 → 100 | 2412 → 2468 | 0.000 → 0.000 |
| `/timepieces/contour-midnight`               |            98 → 99 |           100 → 100 | 2412 → 2047 | 0.000 → 0.000 |
| `/timepieces/contour-verdant`                |            93 → 96 |           100 → 100 | 3245 → 2840 | 0.000 → 0.000 |
| `/wishlist`                                  |            92 → 95 |           100 → 100 | 2719 → 2940 | 0.132 → 0.000 |

Median mobile homepage transfer fell from 469 KiB to 381 KiB. Its JavaScript transfer changed from 153 KiB to 151 KiB. The largest savings came from image delivery. The populated bag transferred 19 KiB less overall, although its scripts grew by 11 KiB.

The first survey found two mobile essays at 88. Total blocking time reached 345 ms on The Design of Contour and 323 ms on The Integrated Bracelet. Our Story scored 94 with a 3.02 s LCP. The internal manual scored 85 with a 4.37 s LCP. All 14 indexable pages scored 100 for Lighthouse accessibility and SEO on both profiles. The 404 and pages deliberately excluded from indexing received lower SEO scores. Dynamic discovery pages also triggered the back/forward cache diagnostic.

A separate three-run follow-up on those public editorial pages gave mobile medians of The Design of Contour 94 → 97, The Integrated Bracelet 94 → 96, Our Story 94 → 94. Both builds used the same focused route order. The desktop follow-up medians were 100. One final desktop bracelet run scored 87. Reprofile the mobile Our Story lead image when the replacement master is ready. [All 36 follow-up observations](phase-8c/editorial-repeats.csv)

These are controlled navigation measurements. A future public deployment needs field data for 75th-percentile LCP, INP and CLS. Localhost also excludes DNS, TLS, CDN distribution and cold remote image transforms. Lighthouse scores vary with the host and its scheduling. [Chrome’s scoring reference](https://developer.chrome.com/docs/lighthouse/performance/performance-scoring/)

## Engineering changes

- The shared layout previously sent full product records to its closed drawer. It now restores a small, validated selection and requests the panel UI and catalogue when needed. Unknown IDs are pruned during bag and wishlist restoration. Existing storage keys and legacy migration remain supported.
- Repetitive product and header links avoid speculative route downloads. Internal design-system CSS loads with the manual. Obsolete selectors from the retired finish preview were removed. The catalogue, article text and route metadata remain server-rendered; gallery, search, annotation and shopping controls retain client state.
- The serif italic loads on demand. The two regular reading faces remain local. Responsive campaign preloads match the phone and desktop picture sources. Gallery lead sizes follow the actual image column. The first discovery result and the standalone craftsmanship lead have explicit loading priority.
- The image optimizer negotiates AVIF or WebP, restricts sources to the four public asset directories and retains optimized variants for at least one day. Existing paths and focal points still resolve through the manifest.
- A populated bag can be much taller than its server-rendered loading state. Transaction pages now reserve the first screen while selections restore. The checkout title is present before the guest form loads.

## Accessibility and browser behaviour

The review used WCAG 2.2 A and AA axe checks, keyboard interaction and browser geometry checks. The automated coverage includes named controls, form label and error associations, contrast, selected states, focus return, reduced motion and the full checkout. The sticky header and mobile purchase bar now reserve scrolling space for focused elements. A new keyboard test caught the routed skip link scrolling without transferring focus to the main landmark. The link now uses native fragment navigation. Gallery dismissal restores focus to the actual opener. Repeated thumbnail descriptions were removed from named search results and order summaries. [WCAG focus visibility guidance](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html)

A Chromium reflow pass visited the 18 storefront pages and the missing-page view at 320, 820 and 1440 CSS pixels. All 19 distinct linked paths and queries resolved, and 27 linked fragments had matching targets. On a 320 × 568 product view, the center of each of 30 successive keyboard targets remained unobscured. The invalid guest form produced zero axe violations. Keyboard checks follow each engine’s native sequence. macOS WebKit uses Option-Tab for links and buttons. Firefox also includes the scrollable drawer body in the tab order. Event Timing samples for changing the gallery, opening the viewer, zooming, dismissing it and opening the bag ranged from 16 to 56 ms on this unthrottled host.

Prettier, ESLint, strict TypeScript, all 16 unit tests and the production build passed. Playwright covered 68 desktop and emulated-mobile checks in Chromium 159.0.8154.6, 30 public checks in Firefox 159 and 30 in WebKit 27.2. Two Firefox axe scenarios exceeded the original 30-second test budget under load and passed on a serial rerun. The Firefox project now allows 90 seconds for a complete scenario. Assertions retain their usual timeouts.

The browser journeys exercised all four product URLs, selected dial changes, fullscreen and zoom controls, six construction annotations, search, saved selections, quantity changes, address errors, history traversal and simulated confirmation. The catalogue, checkout and drawer remained usable with reduced motion. Automated results cover the tested states and engines. A physical-device and live screen-reader review is still open.

## Indexing, privacy and deployment

- Set `SITE_URL` to the chosen canonical origin during **both build and serve**. Use HTTPS on the public host. The sitemap enumerates published collections, watches and essays from their registries. Filters and sorting canonicalize to the unfiltered route. Article publication dates, authors and photographs come from the editorial records.
- An unset origin keeps previews out of the sitemap and requests no indexing. On the public origin, robots permits crawling so crawlers can read the noindex metadata on bag, wishlist, checkout, confirmation and the design manual. A missing product returns HTTP 404 and a link to Timepieces. [Google’s indexing guidance](https://developers.google.com/search/docs/crawling-indexing/block-indexing)
- Share metadata identifies the portfolio and uses existing photography. Structured data describes the WebSite and editorial Articles. Product pages identify the fictional timepieces. Prices, offers, availability, reviews and merchant listings are omitted from structured data.
- Validate the chosen domain, TLS, canonical links and share previews after the owner configures hosting. Preserve Next’s immutable hashed asset caching, distinguish image variants by URL and the Accept header, and retain the optimizer cache across requests. New photography can retain semantic IDs and use new filenames to invalidate cached derivatives.
- Guest contact and address fields stay in React Hook Form memory. Checkout uses a credential-free demo method. Only product IDs and quantities are needed for persistent bag and wishlist state. A tab-scoped receipt stores a reference, count, delivery code and integer-cent total. Regression coverage checks requests, storage and history for guest data and guards duplicate submission.
- Responses include MIME sniffing protection, a restricted referrer policy and a permissions policy disabling camera, microphone, location and browser payments. The server omits its framework identification header. The lockfile advisory audit found zero known vulnerabilities at review time. Recheck advisories when dependencies change.

Phase 8B remains open. Follow the [people-free production checklist](../visual-assets.md#prioritized-production-checklist) for replacement shots, then recheck responsive image sizes, annotation positions and fullscreen quality. Production field metrics remain outstanding until a public release has sufficient traffic.

## Reproduce locally

From the repository root, run the following commands in one terminal. Use the same origin and versions for both builds.

```sh
npm ci
export SITE_URL=http://127.0.0.1:3128
npm run build
npm run start -- --hostname 127.0.0.1 --port 3128
```

In a second terminal at the same repository root, install the pinned audit tools outside the application dependency tree. The Lighthouse runner reads the local production route manifest. For a paired comparison, repeat the procedure from a separate checkout of the baseline revision, using the same copied runner, browser version, route order and test machine. Set `CHROME_PATH` if Chrome is installed outside its standard location.

```sh
audit_dir=$(mktemp -d)
npm install --prefix "$audit_dir" lighthouse@13.6.0 chrome-launcher@1.2.3 puppeteer-core@25.19.0
cp scripts/lighthouse.mjs "$audit_dir/audit.mjs"
node "$audit_dir/audit.mjs" http://127.0.0.1:3128 "$audit_dir/results.jsonl"
```

To repeat the editorial subset, append `/our-story /journal/the-design-of-contour /journal/the-integrated-bracelet` to the runner command. This takes three samples per route and profile.

Run `npm run check` for formatting, linting, strict type checking, unit tests, the production build and Chromium tests. A build with a configured origin should use the same environment for its browser tests. Run `npx playwright install firefox webkit` and `npm run test:cross-browser` for the additional engines. On this macOS host Firefox needed a disposable application-data directory. Launching with `CFFIXED_USER_HOME` set to that temporary directory kept its profile separate from personal browser data.

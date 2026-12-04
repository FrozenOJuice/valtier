# Vercel release guide

Valtier is prepared locally. The owner still needs to choose the canonical hostname and approve the first deployment. The examples below use the reserved domain `watches.example` for local tests.

## Project settings

| Setting                  | Value                                                                                                                                                                |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Project root and preset  | Repository root, Next.js                                                                                                                                             |
| Runtime                  | Node.js 26.x, pinned in `package.json` to the major used for verification                                                                                            |
| Install and build        | `npm ci` and `npm run build`, set in `vercel.json`. Keep the framework output directory default.                                                                     |
| Production configuration | Set `SITE_URL` to the approved public HTTPS origin in the Production environment. It must have no credentials, path, query or fragment. Changes require a new build. |
| Preview and Development  | Leave `SITE_URL` unset. Keep Vercel system environment variables exposed at build time and runtime.                                                                  |
| Access before launch     | Use Vercel Authentication with Standard Protection for generated deployment URLs. Keep Git auto-deployments disconnected during preparation.                         |

The application only needs the canonical origin. The image optimizer, server-rendered discovery routes and metadata endpoints use the Next.js deployment preset. The media registry imports `docs/bloom-asset-manifest.json` during the build. The Vercel upload excludes the design manual, review captures and internal photo references while retaining the manifest and public assets. [Node runtimes](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions) · [System variables](https://vercel.com/docs/environment-variables/system-environment-variables) · [Deployment protection](https://vercel.com/docs/deployment-protection)

## Indexing and delivery

- **Production.** A missing or invalid `SITE_URL` fails the build. Twenty-three current discovery, collection, product and editorial URLs appear in the sitemap. Product and article canonicals use the configured origin. The four browser-tinted finishes omit photo share cards until dedicated imagery is available. Search and sorting canonicalize to the clean catalogue path. Archived editions, bag, wishlist, checkout, confirmation and missing pages carry `noindex`. Structured data describes the fictional website and Journal articles.
- **Previews.** Preview, Development and custom Vercel targets ignore an inherited production URL. They send `X-Robots-Tag: noindex, nofollow`, set HTML robots metadata, disallow crawling in `robots.txt` and publish an empty sitemap. Authentication restricts access to unpublished previews. The internal design manual returns HTTP 404 on hosted builds and remains available for local review.
- **Caching.** Let Next.js and Vercel set route cache policies. Fingerprinted JavaScript is immutable. The image optimizer negotiates AVIF or WebP with `Vary: Accept` and a minimum TTL of 86,400 seconds. Give replacement images new filenames and keep their semantic IDs. Checkout and bag HTML contain a generic initial state. Browser memory and device-local selections supply the individual order.
- **Response headers.** The app sends `nosniff`, a strict-origin-when-cross-origin referrer policy and a permissions policy disabling camera, microphone, location and browser payment APIs. It omits the framework identification header. Confirm the final HTTPS response after domain assignment.

## Local verification

The [final acceptance audit](review/final-acceptance.md) covers the approved Bloom and Aperture storefront. The rehearsal below from 2 December is retained as historical evidence.

Run the standard suite from a full checkout with Node.js 26.x. It builds the local review version, exercises the design manual and completes the storefront journey.

```sh
npm ci
npx playwright install chromium
npm run check
```

To rehearse a release, run the following in a separate shell. The commands use the same test origin at build and runtime. Playwright serves the production build on loopback. Rebuild between environments because Next prerenders metadata, routes and headers.

```sh
export VERCEL=1 SITE_URL=https://watches.example
export VERCEL_ENV=preview
npm run build
npx playwright test tests/e2e/metadata.spec.ts --project=desktop

export VERCEL_ENV=production
npm run build
npx playwright install chromium firefox webkit
npx playwright test tests/e2e/metadata.spec.ts tests/e2e/commerce.spec.ts
```

On 2 December 2026 the local preview build returned 200 on all 18 storefront URLs with the inherited origin suppressed. Its script response advertised one year of immutable caching, and its optimizer served both AVIF and WebP with a one-day cache lifetime. The production rehearsal checked the public routes, private-page metadata, filtered canonical, headers, sitemap and true 404s. The shopping test bought two Midnight watches using fictional details and express delivery. It verified CAD $7,271.25 through confirmation, an empty bag after ordering and absence of guest details from captured requests, browser history and storage. A fresh, upload-filtered source copy completed the frozen npm install and production build on macOS with the manual and reference boards absent. Removing `SITE_URL` from that production configuration stopped the build with the expected error.

| Local build profile        | Result                                                                                                                           |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Local review               | Formatting, lint, strict TypeScript, 24 unit tests, production build and 70 Chromium checks passed, including the design manual. |
| Vercel Preview settings    | Both metadata and direct-access tests passed with a deliberately inherited Production origin.                                    |
| Vercel Production settings | All 20 release checks passed across desktop and mobile Chromium, Firefox and WebKit.                                             |
| Clean deployment sources   | Five desktop checks passed against the fresh install, including an exact sitemap comparison and discovery through confirmation.  |

[Performance evidence and browser methodology](review/engineering-quality.md)

## Deploy after approval

1. Confirm the team, project, reviewed commit and approved production hostname. Configure the Production-only environment value, Deployment Protection and DNS for that hostname. Linking a project with the CLI allows configuration before the first deploy. Starting a Git import can immediately create a deployment.
2. Run the local checks above. Record the current production deployment ID if one exists. From the reviewed, clean checkout linked to the intended team, stage the production build with `vercel deploy --prod --skip-domain`. Record its deployment ID, commit and build result. The generated URL allows inspection before assigning production domains. [Deploy command and domain assignment](https://vercel.com/docs/cli/deploy#skip-domain)
3. Open the protected candidate as an authorized reviewer. Hard-refresh a deep product URL, a Journal essay, a filtered catalogue URL and checkout. Confirm the approved canonical, social image, sitemap hostname, private-page robots directive, security headers, negotiated image response and missing-page recovery. Complete a fictional order and check the bag clears. For a Preview build, verify the noindex header and empty sitemap separately.
4. With approval to go live, run `vercel promote <staged-production-id>`. On the canonical HTTPS host, repeat the deep-link, metadata, image and simulated checkout checks. Record the released ID and previous known-good ID. [Staging and promotion](https://vercel.com/docs/deployments/promoting-a-deployment)

## Roll back a release

If a release breaks purchasing, direct routing or indexing, use **Instant Rollback** in the project dashboard and select the previous eligible production deployment. Confirm the domain and deployment ID, then repeat the production smoke checks above. Rollback reassigns traffic to an earlier build with its original configuration. A first release has no previous production target. In that case, keep the candidate staged while correcting it, or stage and validate a fixed build if it has already gone live.

After rollback, Vercel pauses automatic production-domain assignment. Promote a verified replacement when ready, then review the desired auto-assignment setting. The simulated shop has no server-side orders to migrate. Preserve the bag and wishlist storage keys when fixing a release so returning visitors keep their selections. [Instant Rollback](https://vercel.com/docs/instant-rollback)

## Outstanding review

- The clean install reported a deprecation for the locked ESLint 9 toolchain and an npm install-script notice for the optional macOS file watcher. Lint and the production build passed. Schedule a tooling update separately.
- The owner must confirm the canonical hostname. Hosted build logs, edge cache behaviour, DNS, TLS, share-card rendering and rollback on a real deployment remain unverified.
- Inspect the gallery and purchase controls on physical phones and tablets. Use VoiceOver or NVDA to follow the skip link, select an inline gallery view, open and dismiss search, choose a construction detail, correct checkout errors and reach the receipt. Record the device, browser and assistive technology used.
- Phase 8B remains open for dedicated Bloom dials and consistent Aperture macros, profiles and casebacks. Check the 3 o’clock date, dial lettering, bracelet edges and reflections as each new master arrives. [Prioritized production checklist](visual-assets.md#prioritized-production-checklist)

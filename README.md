# Valtier

Phase 1 provides the local design system for Valtier, a fictional contemporary mechanical watchmaker.

## Review locally

Use Node.js 22.13 or later and npm. From the repository root, run:

```sh
npm ci
npm run dev
```

Open [the design system](http://localhost:3000/design-system). The root route also leads there. Select a colour to copy its hex value, inspect the type and spacing samples, and validate a sample email. Choose a Contour dial under Collection, then open **Preview details** under Components to see the shared selection. Refreshing restores Ivory. Email validation runs in the browser.

## Validate

```sh
npx playwright install chromium
npm run check
```

The check runs Prettier, ESLint, strict type checking, Vitest, the production build and Playwright. Browser tests start a production server on loopback port 3117. Run `npm run format` to apply formatting. After a build, `npm run start` serves the production preview.

## Project notes

- [Vision and Phase 1 scope](docs/vision.md)
- [UI, accessibility and interaction standards](docs/ui-standards.md)
- [Architecture and data ownership](docs/architecture.md)
- [Development roadmap](docs/roadmap.md)
- [Visual asset and photography brief](docs/visual-assets.md)

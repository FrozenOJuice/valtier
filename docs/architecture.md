# Architecture

| Location                            | Responsibility                                                                               |
| ----------------------------------- | -------------------------------------------------------------------------------------------- |
| `src/app/`                          | App Router metadata, local fonts, global CSS, root redirect and internal design-system route |
| `src/styles/tokens.css`             | Tailwind theme, named colours, typography, spacing and motion tokens                         |
| `src/components/ui/`                | Reusable native button and labelled text-field primitives                                    |
| `src/components/preview/`           | Design-system navigation, artwork and interactive specimens                                  |
| `src/data/contour.ts`               | Shared Contour specifications, currency, integer minor-unit price and stable variant IDs     |
| `src/features/collection/`          | Zustand store for the active variant in this browser session                                 |
| `public/brand/`, `public/products/` | Brand artwork and approved web-ready catalogue media                                         |
| `tests/e2e/`                        | Desktop and phone Chromium flows against a production build                                  |

Compose static sections as Server Components. Add a client boundary for clipboard access, selection, forms and dialog behaviour. Keep local interaction state with its owner. Subscribe to narrow slices of shared Zustand state. The variant selector and details specimen read the same catalogue, so prices and specifications stay consistent.

Use React Hook Form with a Zod schema for the client-side email specimen. When commerce gains a backend, validate submissions and resolve prices from trusted catalogue data on the server. No environment variables or external services are required for Phase 1.

The preview has noindex metadata. Hosting it at a public URL would make it accessible to anyone with the link. Set deployment access controls if private review is required.

Vitest checks the catalogue contract. Playwright covers the root entry, anchors, clipboard, form feedback, variant selection, dialogs, accessibility and responsive bounds. See the [README](../README.md) for commands.

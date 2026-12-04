# Working on Valtier

Start with the [product vision](docs/vision.md) and [roadmap](docs/roadmap.md) to identify the current phase. Review the storefront at `/`, Watches at `/timepieces` and the collection exhibitions at `/collections/bloom` and `/collections/aperture`, product pages at `/timepieces/[productId]`, the photographic studies at `/craftsmanship`, editorial pages at `/our-story` and `/journal`, the shopping flow at `/bag`, `/wishlist` and `/checkout`, and the internal manual at `/design-system`.

- Follow the [UI standards](docs/ui-standards.md) when changing typography, colours, responsive behaviour, focus or motion.
- Follow the [architecture guide](docs/architecture.md) for route boundaries, reusable controls, shared client state, form validation and catalogue data.
- Use the [visual asset brief](docs/visual-assets.md) for image production, naming, crops and delivery. All Valtier imagery must be people-free, including reflections and partial bodies. Historical reference boards and retired crops are internal only.
- Update the design-system specimen when changing a shared control. Keep local review instructions in the [README](README.md) accurate.
- Use the typed Journal records for new essays. Check related slugs, product IDs and image roles against the [editorial architecture](docs/architecture.md#editorial-routes-and-content). Keep product claims within the approved specifications.
- Keep checkout guest-only and simulated. Keep form entries in memory, and use the shared integer-cent pricing functions for all bag and checkout totals.
- Run `npm run check` before handing off a change. Install Chromium once with `npx playwright install chromium`.
- Use the [engineering review](docs/review/engineering-quality.md) for Lighthouse reproduction and cross-browser checks. Follow the [release guide](docs/deployment.md) for production configuration, preview indexing and rollback. Keep the Phase 8B photo list open until replacement masters are approved.
- Include a one-sentence Conventional Commit suggestion in the handoff after implementation work.

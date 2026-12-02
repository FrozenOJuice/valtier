# Working on Valtier

Start with the [product vision](docs/vision.md) and [roadmap](docs/roadmap.md) to identify the current phase. Review the storefront at `/` and the internal manual at `/design-system`.

- Follow the [UI standards](docs/ui-standards.md) when changing typography, colours, responsive behaviour, focus or motion.
- Follow the [architecture guide](docs/architecture.md) for route boundaries, reusable controls, shared client state, form validation and catalogue data.
- Use the [visual asset brief](docs/visual-assets.md) for image production, naming, crops and delivery. Check `docs/references/` when reference material is supplied.
- Update the design-system specimen when changing a shared control. Keep local review instructions in the [README](README.md) accurate.
- Run `npm run check` before handing off a change. Install Chromium once with `npx playwright install chromium`.

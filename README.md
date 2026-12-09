# Jiddah Islamic Schools Website

Production website scaffold for Jiddah Islamic Schools.

This project is intentionally separate from the Bishop Foley reference capture and from both earlier Figma attempts. The reference folders remain read-only siblings of this project.

## Status

Architecture and discovery only. No final pages, public claims, production copy, or brand system have been implemented yet.

## Proposed stack

- Astro with TypeScript for static-first rendering and strong SEO defaults.
- Small client-side islands only for navigation, menus, calendars, forms, and other interaction-heavy components.
- Native CSS or narrowly scoped CSS modules for the visual system; avoid a large dependency set until the brand direction is approved.
- A maintained content source can be added later for news, events, staff, and admissions data.

See [docs/BISHOP_FOLEY_BLUEPRINT.md](docs/BISHOP_FOLEY_BLUEPRINT.md) for the evidence-based architecture and [docs/JULES_HANDOFF.md](docs/JULES_HANDOFF.md) for implementation guidance.

## Reference boundaries

- `../bishop_foley/` is a read-only structural and UX reference.
- `../Jiddah Islamic Schools Website Design/` and `../Jiddah Islamic Schools Website Design V2/` are secondary design/content references only.
- No dependency on NOVA, Jiddah Smart Report Engine, Smart Schools Hub, or another application is intended.
# ADASU-KNUST Website - Agent Rules

## Project

Public website for the ADA Students' Union (ADASU) - KNUST Chapter. Keep content accurate, preserve public links/forms, and prioritize accessibility, performance, and maintainability.

## Working rules

- Put documentation in `docs/`. Markdown docs follow `docs/[name]/_.md`.
- Run `npm run lint`, `npm run typecheck`, and `npm run build` before committing.
- Keep commit messages simple, e.g. `feat(ui): refine outreach section`.
- Do not add AI-attribution trailers or generated-by lines to commits or PRs.
- Prefer small, reviewable changes; avoid unrelated refactors.

## UI rules

- Read `docs/UI_CONTEXT/_.md` before changing UI.
- Mobile-first, accessible, and responsive by default.
- Use semantic HTML, visible focus states, and sufficient color contrast.
- Keep pages as Server Components where possible; push `"use client"` only to leaf components that need interactivity.
- Reuse shared tokens/components before adding one-off styles.
- Check light and dark themes and reduced-motion behavior before finishing UI work.

## Content rules

- Preserve official content, external links, Formspree endpoints, and asset paths unless explicitly requested.
- Keep executive/contact/event/resource data in `src/data/site.ts` and AI assistant knowledge in `src/data/ai-kb.ts`.
- When content changes, verify the affected section renders correctly on mobile and desktop.

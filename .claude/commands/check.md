---
description: Verify the site builds, lints, and has no hardcoded strings in components
allowed-tools: Bash, Grep, Read
---

Run the full local verification pass for this project. Report results concisely at the end.

1. `npm run lint` — must pass.
2. `npm run build` — must prerender both `/en` and `/he` as static HTML. If building in an environment without network access to Google Fonts, set `NEXT_FONT_GOOGLE_MOCKED_RESPONSES` (see `CLAUDE.md`).
3. Grep for hardcoded user-facing strings in `components/` — every user-visible string (including ARIA labels) must come from `useTranslations` / `messages/*.json`. Flag anything that looks like direct English or Hebrew text in JSX.
4. Confirm both `messages/en.json` and `messages/he.json` have the same keys — any key in one but not the other will break that locale.
5. Confirm `app/sitemap.ts` includes every page under `app/[locale]/` (Phase 2 pages get forgotten here most often).

Report: ✅ / ⚠️ / ❌ per step, plus any specific offending files or keys.

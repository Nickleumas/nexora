## What changed

<!-- One or two plain sentences: what does this PR do, and why? -->

## Screenshots

<!-- For any visual change, drag in before/after images. Include BOTH English and
Hebrew (RTL) if the layout could differ between them. Delete this section for
copy-only changes. -->

## Checklist

- [ ] `npm run lint` passes
- [ ] `npm run build` passes (it prerenders every page in both languages)
- [ ] Copy changes are in **both** `messages/en.json` and `messages/he.json`
- [ ] No text is hardcoded in components (all strings come from the message files, including ARIA labels)
- [ ] Any new page calls `setRequestLocale(locale)` and is added to the `paths` array in `app/sitemap.ts`
- [ ] Any value the client will swap at launch (URL, phone, asset path) lives in `lib/placeholders.ts`
- [ ] Spacing uses `ps-*` / `pe-*` (not `pl-*` / `pr-*`); fonts use the `headlineFont` / `bodyFont` helpers
- [ ] Tone matches the brief: restrained, no exclamation marks, avoids the word "luxury"
- [ ] I did **not** push to `main` or run a deploy. @migesebastian will review and deploy.

<!-- New here? Read ONBOARDING.md. Full process: CONTRIBUTING.md. Code rules: CLAUDE.md. -->

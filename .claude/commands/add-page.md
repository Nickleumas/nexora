---
description: Scaffold a new Phase 2 page (about, services, how-it-works, partners, faq, contact)
allowed-tools: Bash, Read, Write, Edit
argument-hint: <page-slug>
---

Scaffold a new Phase 2 page for this Next.js + next-intl project. Page slug: **$1**

Create, step by step:

1. **`app/[locale]/$1/page.tsx`** — a Server Component page that:
   - Imports and calls `setRequestLocale(locale)` (required for static rendering).
   - Uses `useTranslations('$1')` where it needs copy.
   - Exports `generateMetadata` with page-specific title and description pulled from the `$1.meta` namespace.
   - Follows the composition pattern in `app/[locale]/page.tsx`.

2. **Message keys** — add a `$1` namespace to both `messages/en.json` and `messages/he.json`:
   - `$1.meta.title`, `$1.meta.description`
   - Plus whatever content keys the page will use (eyebrow, heading, italic, body, etc.)
   - English copy must match the brand voice: affluent, restrained, no exclamation marks, avoid the word "luxury." Hebrew must be a proper translation, not a transliteration.

3. **Sitemap** — add `'/$1'` to the `paths` array in `app/sitemap.ts` so the page appears with language alternates.

4. **Navigation** — update the `links` array in `components/Navbar.tsx` and `linkKeys` in `components/Footer.tsx` to point to `/${locale}/$1` instead of the anchor `#$1`, so the new page is reachable.

5. **Verify** — run `npm run build` and confirm `/en/$1` and `/he/$1` both prerender as static HTML.

Important constraints:
- Reuse existing section components (`ValueProposition`, `EditorialSplit`) where possible. Only build a new component if the page genuinely needs a new section archetype.
- Palette is fixed: ink / ink-soft / bone / sand / taupe / clay / silver. Do not introduce new colors.
- Pill CTAs use the `Arrow` component; headings use `headlineFont(locale)`; body uses `bodyFont(locale)`.
- Use `ps-*` / `pe-*` for directional padding, never `pl-*` / `pr-*`.

When finished, summarize: files created, message keys added, and build result.

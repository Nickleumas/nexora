# Claude Code guide — Nexoraco

This is the marketing site for a boutique private-advisory firm bridging American capital and Israeli real estate. **Private wealth management tone, not real estate agent — think Sotheby's International, not Zillow.** Restrained, confident, quiet.

Phase 1 (home) and Phase 2 (About, Services, How It Works, Partners, FAQ, Contact) are shipped and the build is clean. Phase 3 (listings system) and Phase 4 (Salesforce/Calendly/form integrations) are still scoped but not built. Domain: `nexoraco.org`.

## Read these first

- **`HANDOFF.md`** — original client brief + Phase 1 completion status. The canonical scope document.
- **`README.md`** — setup, deploy, design system tokens, project structure, placeholders to replace.
- **`RECOMMENDATIONS.md`** — competitor analysis and the priority-ordered Phase 2+ roadmap. Read before starting Phase 2 work.
- **`design-references/README.md`** — the two Pinterest references the client shared and what each contributed.

## Stack

Next.js 14 (App Router) · TypeScript · Tailwind CSS · next-intl · Cloudflare Pages target.

Node 18.17+. `npm install && npm run dev` from this directory.

## Critical conventions

- **All copy lives in `messages/en.json` and `messages/he.json`.** Never hardcode strings in components — including ARIA labels. If you add a key, add it to both files.
- **Placeholders are centralized in `lib/placeholders.ts`.** Every URL, number, or asset path the client will swap at launch goes here. Do not scatter these across components.
- **Bilingual-native, not bilingual-added.** Every component must work in both LTR English and RTL Hebrew. Use `ps-*` / `pe-*` (padding-inline-start/end) over `pl-*` / `pr-*`. The `Arrow` component mirrors via CSS — do not import a second icon for RTL.
- **Locale-aware fonts via helpers.** Use `headlineFont(locale)` and `bodyFont(locale)` from `lib/typography.ts` rather than switching font classes in components.
- **Static rendering is preserved via `setRequestLocale`.** Every new Server Component page must call it. Breaking static rendering will regress Lighthouse and Core Web Vitals.
- **Phase 1 palette is the warm earth-tone system** (ink, ink-soft, bone, sand, taupe, clay, silver). See `tailwind.config.ts`. **Do not reintroduce the original cool ink/silver palette from the brief** — it was explicitly superseded with client approval after reference boards were shared.

## SEO expectations

Phase 1 ships JSON-LD `RealEstateAgent`, canonical URLs, hreflang alternates, OG + Twitter metadata, `robots.ts`, `sitemap.ts`. **Any new page must:**

1. Have its own `generateMetadata` with a page-specific title and description (don't rely on the layout defaults).
2. Call `setRequestLocale(locale)` in the page body.
3. Be added to the `paths` array in `app/sitemap.ts` so it appears in the sitemap with language alternates.
4. If it's a listing page (Phase 3), ship `RealEstateListing` + `Offer` + `Place` JSON-LD per `RECOMMENDATIONS.md`.

## Out of scope (still)

Listings system · Salesforce sync · external scraping feed · live contact-form routing · client feedback. These are Phase 3/4. The contact form on `/contact` is mailto-based for now.

## Where to put things

- **New page:** `app/[locale]/<page>/page.tsx` (not `app/<page>/page.tsx` — everything routes through `[locale]`).
- **New section component:** `components/<Name>.tsx`, imported into the page composition.
- **New message key:** add to both `messages/en.json` and `messages/he.json`.
- **New external integration (Calendly, Salesforce, etc.):** a new file in `lib/`, with the launch-swappable identifier in `lib/placeholders.ts`.

## Build verification before ship

```bash
npm run build      # must prerender all locales statically
npm run lint
```

If `next build` shows a page rendering dynamically instead of statically, it's almost always missing `setRequestLocale` — see `app/[locale]/layout.tsx` and `page.tsx` for the pattern.

## Font loading in offline environments

`next/font/google` needs network access to Google Fonts at build time. If building offline (sandbox, CI without egress), set `NEXT_FONT_GOOGLE_MOCKED_RESPONSES=/path/to/mock.json`. Production CI builds have access and don't need this.

## Tone for any copy you write or modify

Follow the brief: affluent, restrained, no exclamation marks, avoid the word "luxury." The model sentences to match are in `messages/en.json` — hero headline, value body, editorial differentiators. Anything you add should sound like it belongs in the same document.

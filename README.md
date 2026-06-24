# Nexoraco — Phase 1 (Home Page)

A polished, deploy-ready home page intended to validate visual direction with the client before the rest of the site is built.

Bilingual (English and Hebrew, RTL), built on **Next.js 14 App Router**, **TypeScript**, **Tailwind CSS**, and **next-intl**, deployed to Cloudflare Pages as a static export.

Production build passes cleanly and prerenders `/en` and `/he` as static HTML.

---

## Quick start

Requires **Node 18.17 or newer**.

```bash
npm install
npm run dev
```

Visits to `/` redirect to `/en`. Hebrew is at `/he`. The language toggle in the navbar preserves the current path while swapping the locale prefix.

```bash
npm run build    # production build — prerenders both locales
npm run start    # serve the production build locally
npm run lint
```

---

## Deploy

The site is a fully static export. `npm run build` writes prerendered HTML for every page in both locales to `./out/`, and the maintainer publishes that directory to Cloudflare Pages:

```bash
npm run build
npx wrangler deploy   # publishes ./out, configured in wrangler.toml
```

No environment variables are required. All placeholder values live in `lib/placeholders.ts`. Deploying to the live site is the maintainer's task. Contributors open a pull request and never deploy (see CONTRIBUTING.md).

---

## What's included

### Home page composition

```
Navbar              transparent → bone+ink on scroll, locale toggle, consultation pill
Hero                full-bleed warm daytime scene, bottom-anchored type, dual pill CTAs
Value proposition   cream band, italic serif tagline, editorial prose, closing line
Editorial split     sand band, image panel + three numbered differentiators
Footer              ink anchor with italic serif tagline, three columns, hairline
Floating WhatsApp   bone default, clay hover, RTL-aware
```

### Production assets

- **`app/icon.svg`** — browser tab icon (served as favicon by Next.js).
- **`app/apple-icon.svg`** — iOS home-screen icon.
- **`public/og-image.svg`** — 1200×630 OG/Twitter card with wordmark + tagline + skyline.
- **`app/robots.ts`** — `robots.txt` with sitemap reference and host directive.
- **`app/sitemap.ts`** — sitemap with per-locale entries and `xhtml:link` alternates.
- **`app/[locale]/not-found.tsx`** — on-brand 404 page with localized copy.
- **`app/[locale]/loading.tsx`** — minimal cream loading state.
- **`RECOMMENDATIONS.md`** — competitor review + Phase 2+ priority roadmap.

### SEO

- **JSON-LD `RealEstateAgent`** structured data in every page (locale-aware).
- **Canonical URLs** per locale with `x-default` → `/en`.
- **hreflang** in three surfaces: HTTP `Link` header (via middleware), HTML `<link>` alternates (via `generateMetadata`), and sitemap `xhtml:link` elements.
- **OpenGraph + Twitter Card** with OG image, locale, alternate locale, site name.
- **Static rendering** via `setRequestLocale` — Core Web Vitals friendly.

See `RECOMMENDATIONS.md` for competitor analysis, Phase 2+ priorities, and the SEO items to add as the site grows.

---

## Design system

Warm earth-tone palette — cream is the dominant surface, warm ink is an accent.

| Token       | Value     | Tailwind class                    | Used for |
|---|---|---|---|
| Ink         | `#1A1612` | `bg-ink` / `text-ink`             | Footer, primary CTA fill, body text on cream |
| Ink-soft    | `#3D332A` | `text-ink-soft`                   | Body text on cream where pure ink is too heavy |
| Bone        | `#F2EBDD` | `bg-bone` / `text-bone`           | Page background, value prop band, hero text |
| Sand        | `#E8DFCD` | `bg-sand`                         | Editorial split band |
| Taupe       | `#B9A482` | `text-taupe` / `border-taupe`     | Eyebrow labels on dark, rule color, serif numerals |
| Clay        | `#8C7252` | `text-clay` / `bg-clay`           | Eyebrow labels on cream, hover fill, accents |
| Silver      | `#B5A794` | `border-silver`                   | Warm hairlines |

CTAs are `rounded-pill` with a trailing arrow (`components/Arrow.tsx`). The arrow mirrors automatically in RTL via `globals.css`.

Fonts load via `next/font/google` — Cormorant Garamond + Inter for English, Frank Ruhl Libre + Noto Sans Hebrew for Hebrew. `headlineFont(locale)` / `bodyFont(locale)` in `lib/typography.ts` pick the right family per locale so components stay locale-agnostic.

The `label-caps` utility gives uppercase tracking on English and a gentler non-uppercase tracking on Hebrew. `italic-serif` renders italic Cormorant in English and regular Frank Ruhl in Hebrew (Hebrew doesn't have proper italic forms).

---

## Language toggle behavior

- Default locale is `en`. Middleware enforces the `/en` or `/he` prefix on every route.
- Visiting `/` redirects to `/en`.
- The toggle swaps only the locale prefix — it keeps whichever path you are on. For Phase 1 that's just `/`, but the logic is ready for Phase 2 pages.
- `<html lang dir>` flips automatically. The whole layout (navbar, hero CTAs, footer columns, pill arrow direction, padding-inline-start) inverts in RTL.
- All user-facing strings live in `messages/en.json` / `messages/he.json`. **Nothing is hardcoded in components.**

---

## Placeholders to replace

All swap targets are centralized in **`lib/placeholders.ts`** so the launch-time edit is one file.

| Key | Replace with | Current |
|---|---|---|
| `heroImage` | Client's Jerusalem photo | `/public/hero-placeholder.svg` (luxury SVG — daytime skyline with dome, olive branches) |
| `editorialImage` | Architectural / interior photo | `/public/arch-placeholder.svg` (luxury SVG — arched villa opening onto a Mediterranean view) |
| `calendlyUrl` | Client's Calendly URL | `https://calendly.com/your-handle/consultation` |
| `whatsappNumber` | Confirm before launch | `972542985933` |
| `contactEmail` | Confirm before launch | `shaked.realestate.tlv@gmail.com` |
| `siteUrl` | Production URL | `https://nexoraco.org` — update before deploying |

The wordmark is set in Cormorant Garamond in the navbar and footer, and is acceptable as an interim per the brief. When a logo file arrives, swap the wordmark `<span>` in `Navbar.tsx` / `Footer.tsx` for a `<next/image>`.

---

## Project structure

```
app/
  [locale]/
    layout.tsx          fonts, <html dir>, metadata, JSON-LD, NextIntlClientProvider
    page.tsx            home composition
    loading.tsx         loading state
    not-found.tsx       404
  globals.css           Tailwind layers, design tokens, label-caps, italic-serif, pill-arrow
  icon.svg              favicon
  apple-icon.svg        iOS icon
  robots.ts             robots.txt generator
  sitemap.ts            sitemap.xml generator with hreflang alternates
components/
  Navbar.tsx            sticky, transparent → bone+ink on scroll, mobile drawer
  Hero.tsx              full-bleed, bottom-anchored text, dual pill CTAs
  ValueProposition.tsx  cream band, italic serif tagline + prose
  EditorialSplit.tsx    sand band, image + three differentiators
  Footer.tsx            ink anchor
  FloatingWhatsApp.tsx  bone default, clay hover
  Arrow.tsx             RTL-aware arrow glyph
i18n/
  request.ts            next-intl config (locales, defaultLocale)
lib/
  placeholders.ts       single source of truth for launch-time swaps
  typography.ts         locale → font-family helpers
messages/
  en.json               English copy + ARIA labels
  he.json               Hebrew copy + ARIA labels
public/
  hero-placeholder.svg  luxury daytime Jerusalem scene
  arch-placeholder.svg  luxury villa archway scene
  og-image.svg          1200x630 social card
middleware.ts           next-intl locale middleware
next.config.mjs         next-intl plugin
tailwind.config.ts      ink / ink-soft / bone / sand / taupe / clay / silver
```

---

## Responsive check

Verified at **375 / 768 / 1440 px**. Hero uses `min-h-[100svh]` to avoid the mobile-browser chrome viewport bug. The value-prop column caps at `680px`.

---

## What is intentionally not in Phase 1

Per the brief: About, Services, How It Works, Partners, FAQ, Contact pages; the listings system; Salesforce sync; external scraping feed; contact form; client feedback. The nav and footer links are anchors, not routes — on purpose.

### Set up for later phases

- The data layer is uncoupled from components. Components currently only pull translated strings. Adding a Salesforce-backed listings feed in Phase 3 will not require any design-system or layout refactor.
- Integration surfaces are isolated in `lib/placeholders.ts`. Replacing the Calendly URL with an embedded widget, or swapping `wa.me` for a routing integration, each touches one file.
- The `[locale]` segment already scopes the whole app, so Phase 2 pages just need sibling files in `app/[locale]/`.
- `generateStaticParams` + `setRequestLocale` are in place, so every Phase 2 page will also prerender as static HTML automatically.

See **`RECOMMENDATIONS.md`** for the full Phase 2+ sequenced scope and competitive analysis.

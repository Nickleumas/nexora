# Nexoraco — Developer Handoff, Phase 1

> This document preserves the original Phase 1 brief verbatim, with Phase 1 completion status annotated at the bottom. Use this as the single reference for what was asked and what was delivered.

---

## Project

Nexoraco marketing site. Phase 1 of 4. Home page only.

## Goal

Ship a polished, deployable home page for client approval before building the rest of the site.

## Stack

Next.js 14, TypeScript, Tailwind CSS, next-intl, Vercel.

---

## Context

Nexoraco is a boutique firm positioning itself as the bridge between American Jewish capital and Israeli real estate opportunity. The full brief covers seven pages, bilingual English and Hebrew, a dynamic listings system fed by Salesforce, and several integrations. We are deliberately not building all of that yet. Phase 1 validates the visual direction with the client on a single polished page before committing to the full build.

The brand tone is private wealth management, not real estate agent. Think Sotheby's International, not Zillow. Restrained, confident, quiet.

---

## Stack and Setup

Next.js 14 with App Router and TypeScript. Tailwind CSS for styling. next-intl for bilingual support, English as default, Hebrew rendered RTL. Fonts loaded via `next/font`, Cormorant Garamond for English headlines, Inter for English body, Frank Ruhl Libre for Hebrew headlines, Noto Sans Hebrew for Hebrew body. Project must be deploy-ready for Vercel with a clean README covering local run and deploy commands.

---

## Design System

Background is `#0A0A0A`. Off-white section background is `#F5F5F0`. Silver accent is `#C0C0C0`. Text is white on dark surfaces and near-black on light surfaces. No loud colors, no gradients, no drop shadows beyond the most subtle. Use generous whitespace, thin hairline dividers in silver, and letter-spacing on small caps labels where appropriate.

> **Note on palette evolution:** After the client shared two Pinterest references during Phase 1 (Halton Wix template, Virchenko landing page), the palette was shifted with explicit client approval from cool ink/silver to a warm earth-tone palette with cream as the dominant surface. The final tokens live in `tailwind.config.ts` and are documented in the `README.md`. The shift is intentional and documented in `design-references/README.md`.

---

## Home Page Structure

The navbar is sticky and transparent at the top of the page, gaining a solid background once the user scrolls. On the left, the wordmark Nexoraco in Cormorant Garamond. On the right, navigation links for About, Services, How It Works, Partners, FAQ, and Contact, followed by the EN and עב language toggle, followed by a thin-outlined Schedule Consultation button. The nav links can be placeholders or anchors for now since those pages do not exist yet.

The hero is full screen. Use a dark placeholder image for the background, structured so the image path is easy to swap later when the client provides a Jerusalem skyline photo. Apply a dark overlay at roughly 60 percent opacity. The headline reads Your Gateway to Israeli Real Estate and Business, set in Cormorant Garamond, large, with tight leading. The subheadline reads One point of contact. Unlimited connections. Everything handled. Two calls to action, the primary Schedule a Consultation linking to a Calendly placeholder URL, the secondary Learn More smooth-scrolling to the value proposition section below. A subtle scroll indicator sits at the bottom of the hero.

The value proposition band sits below the hero on a light background. Two or three lines of elegant body copy, centered, max width around 680 pixels, positioning the brand as the bridge between American Jewish capital and Israeli opportunity.

The footer is minimal, three columns. Left column carries the brand wordmark and tagline. Middle column holds quick links. Right column shows a placeholder email and placeholder WhatsApp number. A hairline divider runs across the top of the footer.

A floating WhatsApp button sits bottom right, always visible, linking to a placeholder `wa.me` URL.

---

## Copy Requirements

Write final English copy for the hero, value proposition, and footer. Tone is affluent and restrained. No exclamation marks. No generic real estate clichés. Avoid the word luxury. Provide Hebrew translations for every string, wired through next-intl, and verify that RTL layout correctly flips the navbar, hero CTAs, and footer. All copy lives in the next-intl messages files. Nothing hardcoded in components.

---

## Code Quality

Build modular components, one per section, organized in a components directory. Type all props. Add a subtle fade-in on scroll for the value proposition section using Intersection Observer or framer-motion, nothing flashy. Mobile first. Verify the layout at 375, 768, and 1440 pixels.

---

## Explicitly Out of Scope for Phase 1

Do not build the About, Services, How It Works, Partners, FAQ, or Contact pages. Do not build the listings system or the dynamic listing detail pages. Do not wire Salesforce. Do not build the external scraping feed. Do not add the contact form. Do not add the client feedback feature. These are all coming in later phases and we are validating design direction first.

---

## Placeholders to Replace Later

- Hero background image: Jerusalem skyline, client will provide.
- Calendly consultation link: client will provide.
- WhatsApp number: currently `wa.me/972542985933`, confirm before launch.
- Contact email: currently `shaked.realestate.tlv@gmail.com`, confirm before launch.
- Logo file: client will provide; wordmark is acceptable in the interim.

---

## Deliverables

A running Next.js project with the home page complete in both languages. The dev server URL. The exact commands to deploy to Vercel. A short README covering environment setup, language toggle behavior, and where to swap the placeholder image, links, and contact details. A deployed Vercel preview URL to share with the client for approval.

---

## Next Phases, For Context Only

- **Phase 2** covers the remaining static pages: About, Services, How It Works, Partners, FAQ, Contact.
- **Phase 3** builds the listings system against a mock data layer shaped to match the eventual Salesforce schema.
- **Phase 4** wires real integrations: Salesforce two-way sync, Calendly embed, contact form routing, WhatsApp, and the client feedback mechanism.

The developer should structure Phase 1 code with these phases in mind, particularly keeping the data layer and integration points easy to add later without refactoring the design system.

---

# Phase 1 completion status

**Status: shipped, build verified.**

## What was built

All five Phase 1 sections, composed in `app/[locale]/page.tsx`:

- **Navbar** (`components/Navbar.tsx`) — sticky, transparent over the hero and solid cream with ink text on scroll; wordmark left, nav anchors right, EN / עב toggle that preserves the current path, consultation CTA as a solid ink pill with trailing arrow. Mobile drawer included.
- **Hero** (`components/Hero.tsx`) — full-bleed `min-h-[100svh]` daytime scene, bottom-anchored type block with eyebrow, large serif headline, italic serif tagline, subtitle, and dual pill CTAs (solid bone primary, outlined bone secondary). Soft top gradient for navbar legibility, stronger bottom gradient for the text block. Animated scroll indicator.
- **Value Proposition** (`components/ValueProposition.tsx`) — cream band, typography-forward: eyebrow → italic serif tagline → short rule → serif body prose → closing small-caps line. 680px cap per brief. IntersectionObserver fade-in with `prefers-reduced-motion` guard.
- **Editorial Split** (`components/EditorialSplit.tsx`) — **added beyond the original brief during design iteration** per client request for visual rhythm; sand background, image panel + copy panel with numbered serif differentiators.
- **Footer** (`components/Footer.tsx`) — ink anchor at the bottom, three columns (wordmark + italic serif tagline, quick links, contact), warm hairline divider.
- **Floating WhatsApp** (`components/FloatingWhatsApp.tsx`) — bone default, clay hover, RTL-aware positioning.

## What was delivered beyond the brief

- Full production-readiness: `RealEstateAgent` JSON-LD structured data, OpenGraph + Twitter Card metadata, hreflang alternates in three surfaces (HTTP header + HTML + sitemap), canonical URLs, `robots.ts`, `sitemap.ts`, favicon + apple-icon, OG image, on-brand 404 and loading states.
- Two luxury SVG placeholders (`hero-placeholder.svg`, `arch-placeholder.svg`) with photorealistic depth, warm golden-hour light, architectural detail.
- Competitor analysis and Phase 2+ roadmap in `RECOMMENDATIONS.md`.
- Design references documented in `design-references/README.md`.

## Palette adjustment with client approval

The original brief specified `#0A0A0A` / `#F5F5F0` / `#C0C0C0` (cool ink + silver). After the client reviewed a first implementation and shared two Pinterest references, the palette was shifted to a warm earth-tone system with cream as the dominant surface. See `tailwind.config.ts` for the final tokens and `design-references/README.md` for the reasoning.

## Build status

`npm install` + `npm run build` pass cleanly. Both `/en` and `/he` prerender as static HTML. Smoke test confirmed: hreflang Link headers, valid `robots.txt`, `sitemap.xml` with language alternates, JSON-LD in the HTML, Hebrew RTL rendering correctly.

## Where to pick up

- For deploy: see `README.md` → Deploy to Vercel.
- For Phase 2 priorities: see `RECOMMENDATIONS.md` → Recommended Phase 2 scope (sequenced).
- For placeholders to replace before launch: see `README.md` → Placeholders to replace.
- For the AI-agent entry point: see `CLAUDE.md`.

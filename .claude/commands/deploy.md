---
description: Deploy the site to Vercel (preview or production)
allowed-tools: Bash, Read
argument-hint: [preview|prod]
---

Deploy to Vercel. Default: preview. Pass `prod` to promote to production.

Checklist before deploying:

1. Confirm `lib/placeholders.ts` has the real (not default) values for `siteUrl`, `calendlyUrl`, `whatsappNumber`, `contactEmail`. If any are still defaults, warn the user before proceeding.
2. Run `npm run lint` — must pass.
3. Run `npm run build` locally to catch any issue before it hits Vercel. Both `/en` and `/he` should prerender as static HTML.
4. If `$1` is `prod`: warn the user that production will be overwritten. Ask for explicit confirmation.

Deploy:

- Preview: `vercel`
- Production: `vercel --prod`

After deploy completes, report the preview/production URL and remind the user to:
- Add a Google Search Console property for the domain and submit `/sitemap.xml`
- Share the preview URL with the client for Phase 1 approval

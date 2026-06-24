---
description: Swap a launch-time placeholder (hero image, Calendly, WhatsApp, email, site URL)
allowed-tools: Read, Edit, Bash
argument-hint: <placeholder-name> <new-value>
---

Update a placeholder in `lib/placeholders.ts`. Usage: `/swap-placeholder calendlyUrl https://calendly.com/shaked/30min`

Valid placeholder names:
- `heroImage` — path to hero background (e.g. `/hero.jpg` after dropping file in `/public`)
- `editorialImage` — path to editorial split image
- `calendlyUrl` — full https URL
- `whatsappNumber` — digits only, no plus sign, no spaces (e.g. `972542985933`)
- `whatsappDisplay` — human-readable format shown in the footer (e.g. `+972 54 298 5933`)
- `contactEmail` — email address
- `siteUrl` — production URL, no trailing slash (e.g. `https://nexoraco.org`)

Steps:

1. Read `lib/placeholders.ts` and locate the current value of **$1**.
2. Replace it with **$2**, preserving the surrounding comment documentation.
3. If **$1** is `siteUrl`, also grep the project to confirm nothing else has the old URL baked in.
4. If **$1** is `heroImage` or `editorialImage`, confirm the new path exists in `/public`.
5. Run `npm run build` to confirm the swap doesn't break anything.

Report the old → new value and the build result.

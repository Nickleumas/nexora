# Contributing to nexoraco

This is the process for getting a change into the Nexora site safely. If you are new to
this kind of work, start with [ONBOARDING.md](ONBOARDING.md), then come back here for the
details.

**The one rule:** every change reaches the site through a pull request that Miguel
reviews and merges. Miguel deploys. Nobody pushes straight to `main`, and nobody deploys
on their own.

## You cannot break the live site by accident

The live site at nexoraco.org is a static export that only updates when the maintainer
runs a deploy by hand. Pushing code, opening a pull request, merging one: none of it
touches the live site on its own. Anything you do lives in the repository until the
maintainer chooses to deploy it, and git can undo any of it. Work without fear. The worst
case is a branch nobody merges.

## Before you start

- You need Write access to `migesebastian/nexoraco` (Miguel sends a GitHub invite).
- The local setup and the day-to-day flow, step by step, are in [ONBOARDING.md](ONBOARDING.md).
- Node 18.17 or newer (the repo pins `20` in `.nvmrc`). Run `npm install` once, then
  `npm run dev` and open http://localhost:3000.

## Branch names

Never commit on `main`. Make a branch first, named `type/short-description`:

| Type | Use it for | Example |
|------|-----------|---------|
| `copy`  | wording and text changes | `copy/about-headline` |
| `feat`  | a new page, section, or feature | `feat/faq-page` |
| `fix`   | fixing something broken | `fix/footer-link` |
| `chore` | config, dependencies, tooling | `chore/bump-next` |
| `docs`  | documentation only | `docs/update-readme` |

## Commit messages

One short line, `type: what changed`, lower case, no trailing period:

```
copy: tighten the about-page intro
fix: correct the Hebrew nav label
feat: add the services page
```

Keep each commit to one logical change. Several small commits on a branch are fine.

## The pull-request flow

1. Start from the latest `main`: pull `main`, then create your branch.
2. Make the change.
3. Run `npm run lint` and `npm run build`. Both must pass before you open a PR. If
   `build` fails saying a page rendered dynamically, that page is missing
   `setRequestLocale` (see [CLAUDE.md](CLAUDE.md)).
4. Commit and push your branch.
5. Open a pull request into `main`. The checklist template appears; fill it in. Miguel is
   auto-requested as reviewer.
6. CI runs `lint` and `build` on your PR. Wait for the green check (see below).
7. Miguel reviews. Respond to comments by pushing more commits to the same branch; the PR
   updates automatically.
8. Once Miguel approves and CI is green, squash-merge and delete the branch.
9. Miguel deploys when he is ready.

## What the CI check means

Every pull request runs an automated check that installs the project, lints it, and builds
it.

- **Green check:** the site lints and builds. Safe to review and merge.
- **Red X:** something is broken. Click "Details" to read the error, fix it on your branch,
  and push again. Do not merge a red PR.

This check is the safety net that catches a broken build before it reaches `main`.

## For the maintainer: reviewing and merging

When a contributor opens a PR:

1. Wait for the green CI check. A red X means it does not build or lint; ask for a fix
   before reviewing.
2. Open the "Files changed" tab and read the diff. For copy, confirm both
   `messages/en.json` and `messages/he.json` changed together. For visual changes, look at
   the screenshots.
3. Leave inline comments, or approve. If you request changes, the contributor pushes more
   commits to the same branch and the PR updates automatically.
4. Once CI is green and you approve, click "Squash and merge"; the branch auto-deletes.
5. Deploy on your own schedule: `npm run build && npx wrangler deploy`.

## Code conventions

The rules for what good code looks like here (bilingual copy in both message files,
`setRequestLocale`, placeholders, the color palette, fonts, SEO, tone of voice) live in
[CLAUDE.md](CLAUDE.md). Read it before writing code. Tools that read project instructions
will pick these up from `CLAUDE.md` automatically, but you are still responsible for the
result.

## Golden rules

- Do not push to `main`. Always work on a branch and open a PR.
- Do not merge a PR that Miguel has not approved, or one with a red CI check.
- Do not deploy. Publishing to the live site is the maintainer's job only.
- Do not commit secrets (passwords, API keys, tokens).
- For any text change, update both `messages/en.json` and `messages/he.json`.
- When unsure, ask before merging.

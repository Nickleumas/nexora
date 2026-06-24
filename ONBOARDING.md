# Welcome, Shaked

This is your guide to making changes to the Nexora website safely. You are new to this
kind of work, and that is completely fine. You will be using Claude Code, which does the
technical git steps for you. Your job is to know what you want to change, check the
result, and follow the simple flow below. Read this once, then keep it open while you
work.

## First, the thing that matters most

You cannot break the live website. The site visitors see only updates when Miguel runs a
"deploy" by hand. Nothing you do, no edit, no save, no upload to GitHub, changes the live
site on its own. Everything you do lives in a safe working copy until Miguel decides to
publish it, and any mistake can be undone. So relax and experiment.

## A few words, explained

You will see these words a lot. Here is what each one means in plain English.

- **Repository (or "repo"):** the folder that holds all the website's files and its full
  history. Ours lives on GitHub at `migesebastian/nexoraco`.
- **Branch:** your own private copy of the files to work on, so your changes do not affect
  the real site until they are ready. You always work on a branch, never on the main copy
  (which is called `main`).
- **Commit:** a saved snapshot of your changes with a short note about what you did. Think
  of it as a labeled save point.
- **Push:** uploading your branch and its commits from your computer up to GitHub.
- **Pull request (PR):** how you propose your branch be added to the site. It is a page on
  GitHub where Miguel reviews your change, comments, and approves it.
- **Review:** Miguel reading your change and either approving it or asking for tweaks.
- **Merge:** adding your approved change into the main copy.
- **Deploy:** publishing the site to the live web address. This is Miguel's job only. You
  never do this.

The whole point: you work on a branch, save your work, open a pull request, Miguel reviews
and merges it, and later Miguel deploys. That is the entire process.

## One-time setup

You only do this part once.

1. **Accept the invite.** Miguel sends you a GitHub invitation by email. Click the link
   and accept it. That gives you access to the repository.
2. **Open Claude Code** on your computer (install it first if you do not have it).
3. **Get the code and run the site.** In Claude Code, say:
   > "Clone the GitHub repo migesebastian/nexoraco to my computer, install it, and start
   > the site so I can see it in my browser."

   Claude Code downloads the project, installs what it needs, and starts a local preview
   (usually at http://localhost:3000). Open that address in your browser and you will see
   the site running on your own machine.

If any part of setup looks confusing, ask Claude Code to explain what it is doing, or
message Miguel.

## Your everyday flow

Every time you want to change something, follow these steps. The quoted lines are examples
of what to say to Claude Code.

1. **Start fresh.** Get the latest version and make a new branch.
   > "Switch to the main branch, pull the latest changes, then create a new branch called
   > copy/short-name-for-my-change."

   Name branches like `copy/about-headline` for text, `fix/broken-link` for fixes,
   `feat/new-page` for new pages.

2. **Make your change.** Describe what you want in plain language.
   > "On the about page, change the headline to '...'. This site is bilingual, so update
   > both the English and Hebrew text."

   For any wording change, the English and Hebrew versions must change together. Claude
   Code knows this rule, but it is the single most common thing to get wrong, so confirm
   it updated both.

3. **Check it.** Always verify before going further.
   > "Run npm run lint and npm run build, and tell me whether both passed."

   Both must pass. If something failed, ask Claude Code to explain and fix it, then check
   again. Also look at the site in your browser to confirm it looks right.

4. **Review what changed.**
   > "Show me exactly what you changed, file by file, in plain language."

   Read it. If it is not what you wanted, say so and refine.

5. **Save and upload.**
   > "Commit this with a clear message and push the branch to GitHub."

6. **Open the pull request.**
   > "Open a pull request into main for this branch, and request a review from
   > migesebastian."

   A checklist appears on the PR. Go through it and tick the boxes that apply.

7. **Wait for the green check.** GitHub automatically lints and builds your PR. A green
   check means it is healthy. A red X means something is broken: ask Claude Code to read
   the error and fix it on your branch. Never ask to merge while it is red.

8. **Wait for Miguel.** He reviews and may leave comments. If he asks for changes, make
   them on the same branch (repeat steps 2 to 5) and the PR updates by itself.

9. **Merge after approval.** Once Miguel approves and the check is green, either Miguel
   merges it, or if he asks you to:
   > "Squash-merge this pull request and delete the branch."

That is the whole loop. Miguel publishes the approved changes to the live site on his own
schedule.

## The golden rules (please never break these)

- **Never work directly on `main`.** Always be on a branch. If Claude Code ever offers to
  push to `main`, say no.
- **Never merge a pull request Miguel has not approved,** and never one showing a red X.
- **Never deploy.** Do not run anything that mentions "deploy", "wrangler", or "publish to
  production". That is Miguel's job only.
- **Never commit secrets.** If a change would add a password, API key, or token to a file,
  stop and ask Miguel.
- **Always update both languages** for any text change.
- **When in doubt, ask.** Ask Claude Code to explain anything in plain language, or message
  Miguel before merging. There is no such thing as a silly question here.

## Where the full rules live

- [CONTRIBUTING.md](CONTRIBUTING.md): the complete process, branch names, and commit style.
- [CLAUDE.md](CLAUDE.md): the technical rules for the site, which Claude Code follows
  automatically. Worth a skim so you understand why Claude Code does certain things.

Welcome aboard.

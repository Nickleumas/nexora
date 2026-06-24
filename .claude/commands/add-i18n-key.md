---
description: Add a translation key to both en.json and he.json, matching the brand voice
allowed-tools: Read, Edit
argument-hint: <namespace.key> <english-text>
---

Add a new translation key to both locale files. Usage: `/add-i18n-key hero.newCta Get in touch`

The brand voice is affluent, restrained, private-advisory. No exclamation marks. Avoid the word "luxury." Match the tone of existing keys (hero.headline, value.body, editorial.heading) — they're the reference for anything you write.

Steps:

1. Parse the key path and English text from the arguments.
2. Add the key to `messages/en.json` with the exact English text provided.
3. Add the key to `messages/he.json` with a proper Hebrew translation (not a transliteration). Use the Hebrew already in the file as a style reference — restrained, no exclamation marks, using `נ״ן` / `דו״ל` / `וואטסאפ` conventions where appropriate.
4. If the key is a tagline or accent line rather than a long body, match the italic-serif pattern of `hero.italic` and `value.italic`.
5. Run `python3 -c "import json; json.load(open('messages/en.json')); json.load(open('messages/he.json')); print('valid')"` to confirm both files remain valid JSON.

Report the added English and Hebrew strings for client review before it's used anywhere.

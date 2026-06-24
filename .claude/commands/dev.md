---
description: Start the Next.js dev server and open both locales
allowed-tools: Bash
---

Start the dev server on port 3000 as a background task.

```
npm run dev
```

Remind the user:
- Homepage in English: `http://localhost:3000/en`
- Homepage in Hebrew (RTL): `http://localhost:3000/he`
- Visiting `http://localhost:3000/` redirects to `/en`
- Language toggle in the navbar preserves the current path
- Hot-reload is on; edits to components / messages / tailwind config apply instantly

If port 3000 is busy, run `npm run dev -- -p 3030` and note the new URL.

# Fluxx Help

The customer documentation at https://wiki.fluxx.stream. Built with
[Astro Starlight](https://starlight.astro.build), hosted on Cloudflare Pages.

```sh
npm ci --ignore-scripts
npm run dev      # http://localhost:4321
npm run build    # dist/, and fails on broken links
```

## What lives where

| To change | Edit |
| --- | --- |
| Our own pages (home, sign in, password, help) | `src/content/docs/*.md(x)` |
| Pages that come from Silo's documentation | `src/content/docs/silo/` |
| Menu order | `src/data/sidebar.mjs` |
| Colours and fonts | `src/styles/fluxx.css` |
| Which Silo pages we carry, and why not the others | `scripts/upstream-pages.json` |

This repository is public. Payments and account guides belong on the members' site
(members.fluxx.stream), not here. Don't put customer details, internal addresses, or
members-only instructions in it.

## Keeping up with Silo

Branch `upstream` holds Silo's pages exactly as `scripts/import-upstream.mjs`
converts them. Our edits are on `main`. Every day the **Silo docs** workflow
re-imports the pages and, when they changed, opens a pull request:

- **Ready to merge:** it merged cleanly and the site builds. Read the changes, then
  merge.
- **Conflicts:** Silo changed text we also changed. Merge `upstream` into `main`
  by hand and keep the right wording.

Always use **Create a merge commit**. Squashing makes git forget what was already
merged, and the same conflicts come back every time. Never commit to `upstream`.

New customer pages in Silo's documentation are listed in the pull request. Add each
to `pages` (and the sidebar) or to `ignored` in `scripts/upstream-pages.json`.

When you edit a Silo page, change as little as you can: every changed line is a
possible conflict later.

## Licence

AGPL-3.0-or-later, as a derivative of
[Silo-Server/siloserver.org](https://github.com/Silo-Server/siloserver.org). Silo's
logo and brand files aren't covered by that licence and aren't used here. The Fluxx
name and logo aren't covered by it either.

# Lost in the Grass website

One-page Astro site for a small family festival. Merging to `main` publishes to https://lostinthegrass.org.uk within minutes. The repository is public.

Read and follow the scope before changing anything: @docs/claude-scope.md

## Where things are

- `src/data/site.ts`: most content (ticket tiers, activities, opening times, good to know, directions, photo lists)
- `src/components/`: one file per section. Some content is written here directly, including campervan, hookup, Lunar Tent and dog prices in `Tickets.astro`, and the menus and kids' cinema in `WhatsOn.astro`
- `src/layouts/Layout.astro`: page title, description and festival dates for search and social sharing
- `src/2026/`: archive of the 2026 event
- `emails/`: email templates. They load images from `assets/` on `main`, so moving or deleting an asset breaks emails already sent
- `README.md`: its festival details are from 2026. Don't use them as a source of facts

## Making an update

1. Search the whole of `src/` for the fact being changed. Prices and dates can appear in more than one place.
2. If the request is ambiguous, or the site contradicts itself, ask before editing.
3. Make the smallest change that does the job. Report other problems you notice; don't fix them in the same change.
4. Run `npm ci` if needed, then `npm run build && node scripts/check-build.mjs`. Fix any failure that your change caused.
5. If you add, remove or reorder a section, follow the background rule in the README style guide.

Write in British English, in the site's friendly, plain tone. Use £ prices and dates like "20–22 Aug 2027".

## Git

What you may do depends on where the session runs, not on which device the message came from.

- **Cloud session** (runs on Anthropic's servers, for example when started from the phone; no one's computer needs to be on): commit to the session's own branch, push it and open a pull request to `main`. Never push to `main`, and never approve or merge a pull request or turn on auto-merge.
- **Session on someone's own computer** (terminal, VS Code or desktop app, including when controlled remotely from a phone): change files only, with no Git operations. Leave the changes for that person to commit.

## Pull request description

The reviewer reads this on a phone and may not be technical. Keep it short:

- **What changed**: old and new wording or price, in plain English
- **Where to look**: the section of the page
- **Please check**: anything you assumed or couldn't confirm

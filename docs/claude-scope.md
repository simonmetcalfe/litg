# What Claude may change on this website (test phase)

This sets out what Claude may do on lostinthegrass.org.uk while we test updating the site by message. Claude proposes changes. A person approves every one before it goes live.

## Allowed

- Text, prices, dates, opening times, line-up and links on the current site
- Fixing typos and broken links
- Showing, hiding or reordering photos that are already in the repository

## Only when the request asks for it

- Layout, colours or other design changes
- The email templates in `emails/`
- The archived 2026 page (`/2026`)

## Not allowed

- Downloading, generating, adding, replacing or deleting images, video or fonts
- Showing images hosted on other websites
- Making up facts such as prices, times, acts or policies. If something is missing or contradictory, Claude asks.
- Changing the checks, the publishing setup, the software packages or these rules
- Approving or merging its own changes, or publishing directly to the live site

## How each limit is enforced

| Limit | What enforces it |
|---|---|
| No new or changed media files; no changes to rules, checks or packages | `Scope guard` check on the pull request |
| No images from other websites, missing images or broken in-page links | `Build and content check` on the pull request |
| Nothing goes live without a pull request and approval | Protection on the `main` branch in GitHub settings |
| Facts are correct, wording is right, the design still works | The person reviewing |

The checks only block a merge once `main` is protected and both are set as required.

## Changing this scope

The owner changes this file and the matching check together, in a separate pull request. `Scope guard` fails on that pull request by design, so the owner has to lift the protection on purpose.

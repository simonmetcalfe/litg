# Content waiting for confirmation

**Claude: read this at the start of every website update.** Remind the person asking about the open items below, and ask if any are now confirmed. When one is, update the site and delete the item from this file. Don't publish details from 2026 as if they were confirmed for 2027.

This file isn't shown on the website, but the repository is public, so keep private details out of it.

## Sections to bring back

Both are still going ahead in 2027, so keep the "Activities & Food" heading. They were removed from `src/components/WhatsOn.astro` on 14 Dec 2026 because they only said "To be confirmed". The 2026 versions, with full layouts, are in `src/2026/components/WhatsOn.astro`.

- [ ] **Cafe & Bar Menu**
  - Needs: the cafe menu and Mal's bar menu for 2027.
  - Goes: in Activities & Food, below the activity boxes. Use the id `cafe-and-bar-menu`, because emails link to it.
  - Old wording to reuse: "Fuel up at the on-site cafe and bar." and "Please bring a few snacks for out-of-hours eating."
- [ ] **Kids Cinema**
  - Needs: the films and times for 2027.
  - Goes: below the Cafe & Bar Menu. Use the id `kids-cinema`.
  - Also: in `src/data/site.ts`, turn "Kids Cinema" in the Kids list back into a link by adding `href: "#kids-cinema"`.

## Details to confirm

- [ ] **Massage**: price for 2027. In 2026 it was £20 for 20 minutes and £40 for 40 minutes (card or cash). Shown in Good to Know.
- [ ] **Sauna & Plunge Pool**: price. Shown in Good to Know.
- [ ] **Treatments**: which treatments, and the prices. Shown in Health & Wellbeing and in Good to Know.
- [ ] **Electric hookup**: how people get one. Good to Know says "tokens available at the bar", but the ticket shop says to book in advance and collect a tag at the gate. Ask the organiser which is right for 2027, then correct Good to Know if needed. The price is settled at £35.
- [ ] **MonkeyFist** and **Jaws Of Experience**: a short description, style and a Spotify or Bandcamp link for each. They weren't in the 2026 lineup. Their cards in the Lineup section say "More info coming soon" until `about` is added in `src/data/site.ts`.

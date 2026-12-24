# Issue 03 — The Business of Survival
Release: 2026-12-23. Fictional setting: 2027.

## Editorial design (superseded by the branching revision below)
An original interactive, branching business comic. Eight business dilemmas, three decisions per page, and Money, Time and Trust resource indicators. All 6,561 paths are traversable; five endings are possible. Scores are illustrative, not business forecasts. Misi and Csaba are ordinary advisers, based on the supplied portrait references, using classic ink contours, hatching, and printed halftone artwork. Each chapter provides a real-world dilemma and visible consequence.

## Issue publication

The publication registry is `comic-issues.json`. Every published locale has a permanent route, compatibility aliases, a 3:2 archive cover and a separate social image. `scripts/generate-publication.mjs` builds both language editions, the shared archive, pricing and the canonical sitemap. Do not edit the generated files in `public/publication/`. Put shared navigation and archive styles in `public/brand/`.

Issue #03 is the latest and is served at the homepage in the preferred supported language. All three issues are published in English and Hungarian. Issue #02 retains noindex. Old archive URLs redirect to the corresponding locale. The diagnostic starts once scope is agreed and the required materials arrive. The form prepares a draft for the visitor to send.

## Implementation and verification
Static HTML/CSS and JavaScript modules; no backend or tracking. Progress is kept in localStorage. Test all decision paths using `npm run test:issue3`; test layout on desktop, tablet, portrait and landscape mobile. The release includes the registry, archive generator, route updates, illustrations, reader and automated logic tests. Run `npm run build` on the full repository before deployment. Verify the production routes and pricing links after deployment.

## Correction — 2026-12-23 (navigation superseded below)
Issue 01 is restored as the locale-aware homepage. Issue 03 is a draft and excluded from the archive and sitemap. Review at `/preview/issue/3`. The approved Issue 01 masthead, cover layout, typeface, stamp and booking action form the reference for subsequent issues. Artwork and headline are issue-specific. Readers may turn any page, jump to the ending, or book directly without choosing any answers. Optional decisions are saved locally; partial scores describe selected decisions only.

## Branching revision — 2026-12-23
The draft is an original gamebook with 28 distinct dated story sections, 48 complete journeys and four endings. Every journey visits six sections. Each decision jumps to a different later day and a non-consecutive numbered section. The 17 scene illustrations are reused only when appropriate to the scene; the cover is a transparent, irregular inked composition using the approved character references and original masthead. The reader can go back, restart, or leave for the original value calculator, booking form and FAQ without completing the story. The homepage, Issue 01, Issue 02 and pricing routes are unchanged. Issue 03 remains draft-only at `/preview/issue/3`. The automated graph test checks reachability, chronological destinations, ending count, path count and resource validity.

## Publication — 2026-12-23
Approved for the main homepage. The registry marks all three issues as published. Issue 03 is the latest and is served directly at `/` and permanently at `/issue/3`; `/preview/issue/3` remains available with a noindex header. The original Issue 01 remains at `/issue/1`, `/en` and `/hu`, and the green English-only Issue 02 remains at `/issue/2` and `/doomed`. The archive shows all three in newest-first order with the same masthead, issue stamp, artwork, title and read action. Issue 02 retains its previous search-engine exclusion, but is no longer hidden from archive readers. The original service and pricing pages remain intact.

### Bilingual release (historical snapshot)
Issue 03 and the archive now have complete English and Hungarian editions. The same 28-node graph drives both language versions; section identifiers, dates, choices and resource effects are unchanged. Hungarian visitors to the homepage receive the latest Hungarian edition; English remains at the root and stable issue route. Pricing retains the selected locale on return. Issue 02 remains English-only as originally specified.

# Issue 03 — The Business of Survival
Release: 2026-12-23. Fictional setting: 2027.

## Editorial design (superseded by the branching revision below)
An original interactive, branching business comic. Eight business dilemmas, three decisions per page, and Money, Time and Trust resource indicators. All 6,561 paths are traversable; five endings are possible. Scores are illustrative, not business forecasts. Misi and Csaba are ordinary advisers, based on the supplied portrait references, using classic ink contours, hatching, and printed halftone artwork. Each chapter provides a real-world dilemma and visible consequence.

## Issue publication
The registry in `comic-issues.json` is the source of truth. Add a new issue with a unique number, title, date, destination, cover and languages. `published` entries are sorted newest first (number breaks date ties); the home page shows the latest while `/issue/N` remains stable. `/issues` is generated at build time. Draft/unlisted issues are excluded from the archive and sitemap. The previously requested hidden green edition remains accessible only through its existing `/doomed` route, and the original English and Hungarian editions retain `/en` and `/hu`. Pricing routes are unchanged. Issue 03 is English only.

## Implementation and verification
Static HTML/CSS and JavaScript modules; no backend or tracking. Progress is kept in localStorage. Test all decision paths using `npm run test:issue3`; test layout on desktop, tablet, portrait and landscape mobile. The release includes the registry, archive generator, route updates, illustrations, reader and automated logic tests. Run `npm run build` on the full repository before deployment. Verify the production routes and pricing links after deployment.

## Correction — 2026-12-23 (navigation superseded below)
Issue 01 is restored as the locale-aware homepage. Issue 03 is a draft and excluded from the archive and sitemap. Review at `/preview/issue/3`. The approved Issue 01 masthead, cover layout, typeface, stamp and booking action form the reference for subsequent issues. Artwork and headline are issue-specific. Readers may turn any page, jump to the ending, or book directly without choosing any answers. Optional decisions are saved locally; partial scores describe selected decisions only.

## Branching revision — 2026-12-23
The draft is an original gamebook with 28 distinct dated story sections, 48 complete journeys and four endings. Every journey visits six sections. Each decision jumps to a different later day and a non-consecutive numbered section. The 17 scene illustrations are reused only when appropriate to the scene; the cover is a transparent, irregular inked composition using the approved character references and original masthead. The reader can go back, restart, or leave for the original value calculator, booking form and FAQ without completing the story. The homepage, Issue 01, Issue 02 and pricing routes are unchanged. Issue 03 remains draft-only at `/preview/issue/3`. The automated graph test checks reachability, chronological destinations, ending count, path count and resource validity.

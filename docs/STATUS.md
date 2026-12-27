# Repository status audit

Audit date: 2026-12-27. Checkout: `foundation/design-system` at `e94dbc1`.

## Summary

**D2 items fully DONE: 3/15 (20%).** One more item, the story layer, is implemented as the deliberate image-sequence replacement and is marked CHANGED; counting it as delivered gives 4/15 (27%). The checked-out working tree contains substantial uncommitted work, so this report distinguishes files in the checkout from committed history. `docs/implementation-plan.pdf` is absent; the user-provided checklist was used as the plan source.

Five most important gaps:

1. No GitHub Actions workflow, Vercel configuration, or preview-deploy setup is present.
2. Events and hackathon work exists on `origin/dev` but is not integrated into this checkout; about, archive, and their supporting data remain absent here.
3. The home story and sponsor/event data still include placeholder/sample content; confirmed figures, real assets, and final copy are missing.
4. Per-route SEO and event structured data are incomplete, and there are no route Open Graph images.
5. README, ownership, and branch-protection documentation are incomplete; dead Three.js story code and temporary media/check files remain.

## Checklist

| # | Owner / item | Status | Evidence | Notes |
|---:|---|---|---|---|
| 1 | D2 — Scaffold, CI, Vercel previews | PARTIAL | `package.json`, `next.config.ts`; no `.github/workflows`, `vercel.json`, or `.vercel/project.json` | Next scaffold exists. No CI workflow or preview deployment configuration was found. |
| 2 | D2 — Design tokens, no feature hex values | PARTIAL | `src/app/globals.css`; raw values in `src/components/story/film/SequenceLayer.tsx`, `src/components/story/three/*`, `src/app/layout.tsx` | Tokens are defined in `@theme`. Hex offenders: SequenceLayer `#090807`; Three files `Beam.tsx` `#f8efd8`, `FilmStrip.tsx` `#120c0a/#ebcf9f/#7a1212/#5a3a24/#e3a92b`, `StoryCanvas.tsx` `#f8efd8/#f3d8ad`, `MarqueeBulbs.tsx` `#7a1212/#e3a92b`, `Projector.tsx` `#24170f/#5a3a24/#e3a92b/#7a1212`; `layout.tsx` has browser `themeColor: #7a1212`. |
| 3 | D2 — Eight foundation components | DONE | `src/components/ui/{Button,MarqueeHeading,TicketCard,StampStat,Card,PlaceholderPage}.tsx`; `src/components/layout/{Navbar,MobileMenu,Footer}.tsx` | All requested components are present. |
| 4 | D2 — Development-only `/styleguide` | DONE | `src/app/styleguide/page.tsx` | Production branch calls `notFound()`. |
| 5 | D2 — Schemas, repositories, sample filtering | PARTIAL | `src/lib/schemas/{common,sponsor,merchandise}.ts`, `src/lib/repo/{sponsors,merchandise}.ts`, `src/data/{sponsors,merchandise}.ts` | Local data path and production filtering exist. Firestore is not implemented, and current branch lacks event, member, FAQ, and archive contracts/data. |
| 6 | D2 — `/sponsors/call` | PARTIAL | `src/app/sponsors/call/page.tsx`, `src/data/sponsors.ts`, `src/components/sponsors/TierComparison.tsx` | Requested tiers and contact email are present; benefits render as table/cards. Confirmed reach figures and downloadable brochure are not present; brochure is currently an email request. |
| 7 | D2 — `/sponsors` | PARTIAL | `src/app/sponsors/page.tsx`, `src/components/sponsors/{LogoMarquee,LogoGrid,Credits}.tsx` | Pause control, grid, credits, and year labels exist. Marquee has two rows on desktop and one on mobile. Sponsor data is sample data and production filtering hides it. |
| 8 | D2 — Placeholder `/merch`, `/members`, `/faq` | DONE | `src/app/{merch,members,faq}/page.tsx`, `src/components/ui/PlaceholderPage.tsx` | All three routes use PlaceholderPage; phoenix still asset is referenced. |
| 9 | D2 — Route fade | PARTIAL | `src/app/template.tsx`, `src/components/motion/TransitionLink.tsx` | Template applies a 250 ms flicker and reduced-motion override. TransitionLink exists but has no usages elsewhere in `src`. |
| 10 | D2 — Story layer | CHANGED | `src/components/story/film/{StoryFilm,SequenceLayer,PosterLayer,useLenis}.tsx`, `src/app/page.tsx`, `docs/story-contract.md` | The requested deliberate replacement is present: canvas image sequence, Lenis, poster fallback, loader, skip link, navbar state, and marquee finale. `src/components/story/three/` has no imports/references from active `src` code and is dead code; Three packages remain dependencies. `FilmLayer.tsx` is an unused compatibility placeholder. |
| 11 | D2 — Performance budgets | PARTIAL | `src/app/layout.tsx`, `src/components/story/film/SequenceLayer.tsx`, `public/media/story/` | next/font and image usage exist, and story assets are generated. No enforced JS budgets were found. Build output did not emit first-load JS size figures, so route bundle sizes are unavailable from this run. |
| 12 | D2 — SEO | PARTIAL | `src/app/{layout,robots,sitemap}.ts`, metadata on sponsor/placeholder routes | Root metadata, robots, sitemap, and preview no-index behavior exist. Home lacks route metadata; route OG images and event structured data are absent. Sitemap includes event paths not built in this checkout. |
| 13 | D2 — Error states | PARTIAL | `src/app/{not-found,error}.tsx`, sponsor and merch route components | “The film has gone missing,” “Projector trouble,” “Credits still rolling,” and “The counter opens soon” are represented. Event/archive not-found, registration, and distinct data-failure states are absent on this branch. |
| 14 | D2 — Accessibility | PARTIAL | `src/components/layout/MobileMenu.tsx`, `src/components/sponsors/LogoMarquee.tsx`, `src/app/page.tsx`, `src/components/story/film/` | Skip link, keyboard menu handling, marquee pause, motion fallback, and image decoration are present. StoryLab has no page-level h1; dialog focus containment and a full route-by-route audit are not established. |
| 15 | D2 — CODEOWNERS, branch protection notes, README | PARTIAL | `README.md`; no `CODEOWNERS` or branch-protection document found | README is only a one-line starter. No ownership or branch-protection notes exist. |
| 16 | D1 — Schemas/data for events, hackathons, members, FAQ, archive | PARTIAL | Current branch `src/lib/schemas/` and `src/data/`; `origin/dev` has event/hackathon schemas and repos | Event and hackathon work exists on `origin/dev`, not this checkout. Members/FAQ/archive data and schemas are missing here. |
| 17 | D1 — Home story, FAQs, metadata, OG image | PARTIAL | `src/app/page.tsx`, `src/components/story/film/ScenesSixOverlay.tsx` | Six scenes and finale are present, but home copy and ticket/figure content include placeholders/sample text. No five-FAQ block, home metadata export, or home `opengraph-image` is present. |
| 18 | D1 — Event routes and states | PARTIAL | Current build route list; event routes exist in `origin/dev` tree | `/events`, `/events/tech`, `/events/non-tech`, and `/events/[eventSlug]` are absent from this checkout and present on `origin/dev`. They are not part of the current branch build. |
| 19 | D1 — Hackathon, about, archive and PhotoBoard | PARTIAL | Current build route list; `origin/dev` has `src/app/hackathon/page.tsx` | Hackathon route exists only on `origin/dev`. About, archive routes, PhotoBoard, and lightbox are absent from this checkout. |

## Checks and build output

- `npm run lint`: **PASS**, exit code 0.
- `npx tsc --noEmit`: **PASS**, exit code 0.
- `npm test`: **PASS**, 3 test files and 15 tests passed.
- `npm run build`: **PASS**, Next.js 16.5.3 / Turbopack; static generation completed for 13 pages.
- Routes emitted by the build: `/`, `/_not-found`, `/faq`, `/members`, `/merch`, `/robots.txt`, `/sitemap.xml`, `/sponsors`, `/sponsors/call`, `/story-lab`, `/styleguide`.
- First-load JavaScript sizes: **not reported by this build output**. The build printed no per-route or shared first-load JS size table.
- The plan PDF was not available at `docs/implementation-plan.pdf`; checklist items above are from the provided prompt.

## Blocked on others

- Final home-story copy, confirmed reach/attendance figures, and event schedule/content.
- Official sponsor and partner logos, event/community photos, and archive photography.
- Final sponsor benefit confirmation and a published brochure PDF.
- Member, FAQ, event, hackathon, and archive source data and ownership decisions.
- Confirmed public canonical URL / social image assets and deployment/branch-protection settings.

## Cleanup

- Remove or archive `.tmp-check/` (contains temporary PNG/JPEG review images).
- Remove unreferenced `src/components/story/three/` and its Three.js dependencies if the sequence player is now canonical.
- Remove or replace the unused `src/components/story/film/FilmLayer.tsx` compatibility placeholder.
- Replace remaining feature hex colors with tokens where appropriate; the layout theme-color literal is a metadata exception.
- Update the final paragraph of `docs/story-contract.md`, which still describes adding the phoenix GIF even though WebP assets are present.
- `media-src` is ignored by `.gitignore` (line 44). Generated `public/media` assets are currently untracked. No tracked files over 1 MB were found. The working tree also has uncommitted source/package changes and untracked story/media work; `git status --short` shows those changes are not committed.

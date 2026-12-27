# Repository status audit

Audit date: 2026-12-27. Branch: `feature/story-film`, with `origin/dev` merged.

## Summary

**D2 items fully DONE: 3/15 (20%).** The story layer is delivered as the deliberate image-sequence replacement and is marked CHANGED; counting it as delivered gives 4/15 (27%). The implementation-plan PDF is absent, so this audit uses the checklist supplied in the request.

Five most important gaps:

1. No GitHub Actions workflow, Vercel preview deployment setup, or project config was found.
2. Member and FAQ records/repos are missing; home photography and some reach figures remain placeholder or unconfirmed.
3. Per-route SEO and event structured data are incomplete; there are no route Open Graph images.
4. Sponsor reach figures, final benefits, logos, and a downloadable brochure need confirmation or assets.
5. README, ownership, and branch-protection documentation are incomplete; dead Three.js code, temporary files, and oversized untracked MP4 outputs remain.

## Checklist

| # | Owner / item | Status | Evidence | Notes |
|---:|---|---|---|---|
| 1 | D2 - Scaffold, CI, Vercel previews | PARTIAL | `package.json`, `next.config.ts`; no `.github/workflows`, `vercel.json`, or `.vercel/project.json` | Next scaffold exists. No CI workflow or preview deployment configuration was found. |
| 2 | D2 - Design tokens, no feature hex values | PARTIAL | `src/app/globals.css`; `SequenceLayer.tsx`, `story/three/*`, `layout.tsx` | Tokens are in `@theme`. Hex offenders: SequenceLayer `#090807`; Three files Beam `#f8efd8`, FilmStrip `#120c0a/#ebcf9f/#7a1212/#5a3a24/#e3a92b`, StoryCanvas `#f8efd8/#f3d8ad`, MarqueeBulbs `#7a1212/#e3a92b`, Projector `#24170f/#5a3a24/#e3a92b/#7a1212`; layout has browser `themeColor: #7a1212`. |
| 3 | D2 - Eight foundation components | DONE | `src/components/ui/{Button,MarqueeHeading,TicketCard,StampStat,Card,PlaceholderPage}.tsx`; `src/components/layout/{Navbar,MobileMenu,Footer}.tsx` | All requested components are present. |
| 4 | D2 - Development-only `/styleguide` | DONE | `src/app/styleguide/page.tsx` | Production branch calls `notFound()`. |
| 5 | D2 - Schemas, repositories, sample filtering | PARTIAL | `src/lib/schemas/`, `src/lib/repo/`, `src/data/` | Sponsor/merch local data and production filtering exist. Firestore is not implemented; event, hackathon, community contracts/data are present, but member/FAQ data and repos are not. |
| 6 | D2 - `/sponsors/call` | PARTIAL | `src/app/sponsors/call/page.tsx`, `src/data/sponsors.ts`, `TierComparison.tsx` | Tiers, contact, and benefit layouts exist; confirmed reach figures and downloadable brochure do not. |
| 7 | D2 - `/sponsors` | PARTIAL | `src/app/sponsors/page.tsx`, `src/components/sponsors/*` | Marquee, pause control, grid, and credits exist; sample sponsor data is hidden in production. |
| 8 | D2 - Placeholder `/merch`, `/members`, `/faq` | DONE | `src/app/{merch,members,faq}/page.tsx`, `PlaceholderPage.tsx` | All use PlaceholderPage; phoenix still is referenced. |
| 9 | D2 - Route fade | PARTIAL | `src/app/template.tsx`, `TransitionLink.tsx` | Template applies a 250 ms flicker and reduced-motion override. TransitionLink exists but is unused elsewhere in `src`. |
| 10 | D2 - Story layer | CHANGED | `src/components/story/film/*`, `src/app/page.tsx`, `docs/story-contract.md` | Image-sequence canvas, Lenis, fallback, loader, skip link, navbar state, and finale are present. `src/components/story/three/` has no active references and is dead code; Three packages remain dependencies. `FilmLayer.tsx` is an unused compatibility placeholder. |
| 11 | D2 - Performance budgets | PARTIAL | `src/app/layout.tsx`, `SequenceLayer.tsx`, `public/media/story/` | next/font and story assets exist; no enforced JS budgets. Build output does not emit first-load JS sizes. |
| 12 | D2 - SEO | PARTIAL | `src/app/{layout,robots,sitemap}.ts`, route metadata | Root metadata, robots, sitemap, and preview no-index behavior exist. Home route metadata, route OG images, and event structured data are absent. |
| 13 | D2 - Error states | PARTIAL | `src/app/{not-found,error}.tsx`, route components | Requested general, sponsor-empty, and merch headlines exist. Registration and distinct data-failure states are absent; event/archive not-found exist. |
| 14 | D2 - Accessibility | PARTIAL | `MobileMenu.tsx`, `LogoMarquee.tsx`, `src/app/page.tsx`, story film components | Skip link, keyboard menu, marquee pause, native dialog focus trap, motion fallback, and image decoration exist. StoryLab lacks a page-level h1; full route audit is outstanding. |
| 15 | D2 - CODEOWNERS, branch protection notes, README | PARTIAL | `README.md`; no CODEOWNERS found | README is a one-line starter. No ownership or branch-protection notes exist. |
| 16 | D1 - Schemas/data for events, hackathons, members, FAQ, archive | PARTIAL | `src/lib/schemas/{event,hackathon,community}.ts`, `src/lib/repo/{events,hackathons,archive,guests}.ts`, `src/data/*-data.ts` | Event, hackathon, guest, and archive schemas/data/repos are integrated. Community schemas cover members/FAQ, but member/FAQ data and repos are absent. |
| 17 | D1 - Home story, FAQs, metadata, OG image | PARTIAL | `src/app/page.tsx`, `src/components/story/Scene1Lights.tsx` through `Scene5Credits.tsx`, `ScenesSixOverlay.tsx` | D1 scene content is inside six transparent story sections. Scene 2 photos and some figures remain placeholders/unconfirmed; no five-FAQ block, home metadata, or home `opengraph-image`. |
| 18 | D1 - Event routes and states | DONE | `src/app/events/`, `src/components/events/` | Index, tech/non-tech, detail/not-found, filters, and three-day timeline are present. |
| 19 | D1 - Hackathon, about, archive and PhotoBoard | DONE | `src/app/{hackathon,about,archive}/`, `src/components/archive/PhotoBoard.tsx`, `ReelHeader.tsx` | Requested routes and archive/photo-board UI are integrated. Archive photos still need real media. |

## Checks and build output

- `npm install`: PASS. npm reported peer-dependency warnings for ESLint 10 and three vulnerabilities (1 moderate, 2 critical).
- `npm run lint`: PASS (exit 0).
- `npx tsc --noEmit`: PASS (exit 0).
- `npm test`: PASS (3 files, 15 tests).
- `npm run build`: PASS (Next.js 16.5.3 / Turbopack; 28 static-generation entries including dynamic event and archive params).
- Final routes: `/`, `/_not-found`, `/about`, `/archive`, `/archive/[edition]` (generated `/archive/2026`), `/events`, `/events/[eventSlug]` (sample event slugs generated), `/events/non-tech`, `/events/tech`, `/faq`, `/hackathon`, `/members`, `/merch`, `/robots.txt`, `/sitemap.xml`, `/sponsors`, `/sponsors/call`, `/story-lab`, `/styleguide`.
- First-load JavaScript sizes: not emitted in the Next.js build output.

## Blocked on others

- Final home-story copy, confirmed reach/attendance figures, and official event content.
- Sponsor/partner logos, event/community photos, archive photography, and a published brochure PDF.
- Member and FAQ source data and repository implementations.
- Confirmed public canonical URL/social image assets and deployment/branch-protection settings.

## Cleanup

- `.tmp-check/` remains in the workspace but is ignored; `media-src` is ignored too.
- Remove unreferenced `src/components/story/three/` and its Three.js dependencies if the sequence player is canonical.
- Remove or replace unused `src/components/story/film/FilmLayer.tsx`.
- Replace remaining feature hex values with tokens where appropriate; layout theme-color is a metadata exception.
- `docs/story-contract.md` still says to add `phoenix.gif` before generating WebPs, though WebP assets are already present.
- Generated `story-desktop.mp4` and `story-mobile.mp4` exceed the 1 MB commit limit and remain untracked; `scripts/build-story.mjs` can regenerate them. No committed file over 1 MB was found. Checked-in frames and posters total 3,955,282 bytes.

# PROJECT STATUS – Kiinteistö-Expertti Masa Oy

_Keep this file current at every milestone (Master Prompt §20). A new session must be able to
continue from this file alone._

| | |
|---|---|
| Target company | Kiinteistö-Expertti Masa Oy (Y-tunnus 2112858-0), Kotakuja 4 A 1, 80170 Joensuu |
| Original website | none (email domain kiinteistomasa.fi has no web server) |
| Package | apollo |
| Languages | fi |
| Mode | demo |
| Repository | https://github.com/samijturunen01/kiinteisto-expertti-masa-demo |
| Live demo | https://samijturunen01.github.io/kiinteisto-expertti-masa-demo/ |
| Starter | Hades Design Technical Starter v2.4.1 (`package.json → hadesStarter`), initialised 2026-12-08 |

## Project-specific requirements and user instructions

- Master Prompt (`C:\VERKKOSIVUT\Prompt.md`), Apollo package, no extra module. Existing website: none.
- No Facebook/Instagram page (searched in signed-in Chrome 8.12.2026), no Google reviews/photos/hours.
- No logo exists → concept wordmark (requires customer approval). No photos → licensed Unsplash stock,
  labelled "Kuvituskuva" (avoiding the stock used in the Tikkamäen Huolto demo).
- Unsplash: search pages read in Chrome (screenshots of the tab timed out; thumbnails were pulled from
  images.unsplash.com and reviewed as contact sheets locally).

## Conversion strategy

Details: `docs/CONVERSION_STRATEGY.md`. B2B, quote-based. Primary goal: quote request
(`/yhteystiedot#lomake`, `?palvelu=` preselect). Secondary: phone 040 570 9991 (header, hero, mobile
call bar, closing CTAs), email, Taloyhtiöille checklist, YTJ registry check.

## Brand kit (concept – the company has no logo or brand colours)

- **Logo colours:** none exist. Concept mark `public/brand/mark.svg` (house outline + check mark).
- **Tokens** (`src/styles/index.css`): `ink #10313a` (deep petrol – Karelian winter dusk; main colour,
  theme-color), `ink-2 #174451`, `ink-3 #24596a` (surfaces/borders on ink), `amber #f0962e` (signal amber
  of hi-vis work wear and plough beacons – CTAs, the round, checkpoints), `amber-soft #f7c98d`,
  `amber-deep #9a4e08` (derived for text on paper, ≥ 4.5:1), neutrals tinted towards the ink:
  `paper #f5f2eb`, `snow #fbfaf6`, `sand #e9e3d7`, `line #d6cfc1`, `stone #4f5c5a` (muted text),
  `frost #dde8e6`, `mist #b3c9c8` (muted text on ink).
- **Fonts:** Archivo variable (width 112–125 %, 800–900) for display and the wordmark – sturdy, wide
  grotesque like building signage; Source Sans 3 for body (readable, full Finnish support).
- **Motif:** the gable (pääty) + the check mark = "huoltokierros": eyebrow gable icon, gable-notched
  photo frames, check-mark bullets, the rule with an amber checkpoint, gable row in page headers,
  house + tick in the closing CTA.
- **Brand in the wild:** none found (no vehicles, signage or premises photographed online).
- **Voice:** no owner-written text exists. B2B audience (boards, isännöitsijät) → "me" form, the reader
  addressed with *te*; plain, practical, local ("Joensuun talvessa…"). No slogans existed.

## Creative direction – "Huoltokierros" (the maintenance round)

- Hero composition:
  - Material inventory: 0 authentic photos; 7 licensed stock photos (2400 px) as illustration only;
    no logo; verified phone, founding year, registry facts.
  - Material in the hero? Stock is no proof of the company's work → brand-led hero; photos start in
    the service selector.
  - Strongest material: the verified facts (Joensuu, since 2007, direct contact) + the brand idea.
  - Candidates: (A) headline + CTAs left, SVG elevation of a Joensuu apartment block and row houses
    with the amber round right, on a ground line; (B) text over a full-bleed winter apartment stock
    photo; (C) oversized headline with a wide stock photo band below.
  - Chosen: **A**. B lost: a stock building in the first screen reads as "our property/our work"
    (misleading) and needs a heavy scrim. C lost: same misleading risk and pushes CTAs down at
    1366×768. No enlargement relevant (no authentic photos).
- Signature hero moment: on a fresh home load an amber line draws one round around the buildings
  (CSS stroke-dashoffset, ~1.35 s), four checkpoints pop their ticks in order, four windows light up
  briefly; `endIntro()` at 1.7 s. Final state = the static drawing; reduced motion shows it at once.
- Scroll reveals: photos settle inside their gable frames (scale 1.08 → 1); the services rule draws
  a short amber segment. Nothing moves content.
- Selectors: service selector (hover preview, mouse only, 100 ms intent) and year ring (no hover);
  all panels in one grid cell.

## Current phase

Phase 14 – handover (deployed 8.12.2026).

## Completed

- Research → `docs/CONTENT_SOURCES.md` (PRH/YTJ API, Google Maps data, Facebook, directories).
- Concept brand kit, favicon, OG image (rendered with the site fonts), theme-color.
- Pages: Etusivu, Palvelut (4 areas + FAQ), Taloyhtiöille (tender checklist), Yritys, Yhteystiedot
  (form first), Tietosuojaseloste, 404.
- Quote form `tarjouspyynto` (demo transport), `apps-script/Site.js` mirrored.
- Docs: strategy, measurement, sources, provenance, image replacements, customer report MD + PDF
  (5 pages, visually inspected).
- Tests: `tests/site/kiinteisto-masa.spec.ts` (selectors same height, hover preview, form first,
  preselect, contact links, intro, word breaks at 320–1366 px), `src/components/season.test.ts`.

## Remaining (production, if purchased)

- Customer confirmations (CONTENT_SOURCES → To confirm): services, area, address, wordmark, 2003 history.
- Own photos (IMAGE_REPLACEMENT_LIST).
- Apps Script deployment, Turnstile widget (`npm run turnstile -- create`), `FORM_ENDPOINT`,
  `TURNSTILE_SITE_KEY`, privacy retention decision + notice approval, production URL/DNS, optional
  consent-based analytics. Recommend completing the Google Business Profile.

## Design decisions

- Light base (paper), ink sections for contrast (fact strip, year ring, footer, CTA).
- No map: the registered address is not a customer-facing location (looks residential).
- No reviews / open status: none exist / no hours.
- Component styles live in `@layer components` so Tailwind utilities (e.g. `hidden`) override them.

## Known issues

- None open.

## Asset permissions

- Stock: Unsplash License (free commercial use). Brand assets: created for the demo. Fonts: OFL.

## Testing status

- `npm run validate`: lint, typecheck, unit tests, build, check-dist (0 errors/warnings), secrets,
  Playwright (desktop, mobile, production-preview) – green on 8.12.2026.
- review:shots at 1440/390/320: no overflow, no console errors; images inspected.

## Deployment status

Deployed 8.12.2026 via GitHub Actions (CI + Deploy green). `DEPLOY_ENABLED=true` on this repository only. Live check: all routes 200, unknown URL 404, noindex, Konseptidemo in footer, no console errors at 1366 and 390 px, intro plays and ends, `?palvelu=` preselect works, demo form shows "Demoversio – viestiä ei lähetetty."

## Next recommended action

Present the demo and the PDF report to the customer; collect the confirmations listed above.

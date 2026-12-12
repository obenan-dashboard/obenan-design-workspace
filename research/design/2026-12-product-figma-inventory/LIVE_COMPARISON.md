# Live dashboard against product Figma (2026-12-11)

Run state: `OBSERVED_EVIDENCE / NOT_DESIGN_APPROVAL`

This file records what the production dashboard rendered on 2026-12-11 and
sets it beside the green (developer-ready) Figma pages listed in
[FIGMA_SOURCES.md](FIGMA_SOURCES.md). It proposes nothing as canon. Token and
component proposals belong in the decision queue in
[STATUS.md](../../../STATUS.md); approvals belong in
[DECISIONS_LOG.md](../../../DECISIONS_LOG.md).

## Evidence freshness

- Observed through: `2026-12-11`
- Source revision: `Production dashboard landing views as rendered on 2026-12-11; Figma file ExtibQ2Swr89k1Wh13gKM7 as read on 2026-12-11`
- Re-verify on or before: `2027-03-11`

## Method and limits

- The original visit used a signed-in session. No form, save, generate,
  create, request or chat control was used. **Correction, 2026-12-12:**
  [loading Insights or Indexability can itself save listing completeness](../../../knowledge/product/UI_UX_KNOWLEDGE_DOC.md#101-the-one-exception-pages-that-write).
  An automatic write during that visit is neither confirmed nor ruled out.
  Do not repeat the visit. Use isolated synthetic data or verified demo mode.
- For each section landing page, every visible DOM element was tallied by its
  computed `color`, `background-color`, `border-radius`, `font-size`,
  `font-weight` and `font-family`. Counts show how often a value is rendered on
  that page, not what the design intends.
- Only the landing page of each section was read. Drawers, modals, empty
  states, error states, mobile widths and dark mode were not read.
- Figma values come from the read-only connector inventory in
  [inventory/](inventory/) and the August 2026 audit
  [FIGMA_CODE_PARITY_AUDIT.md](../2026-08-unified-design-discipline/FIGMA_CODE_PARITY_AUDIT.md).
- Production source code was not read in the original run. See the separate
  [December 12 code comparison](SMALL_DETAILS_BIG_SYSTEM.md#what-already-exists).

## Shared shell

| Observation | Value seen live |
|---|---|
| Font family | `HelveticaNeue` on every page. 5 `ui-sans-serif` fallbacks on Discoverability only |
| Styling | Tailwind utilities observed; computed styles alone cannot identify component ownership |
| `:root` brand variables | `--brand-primary: #0066FF` (defined, not rendered on any page read); `--brand-header-bg: rgba(255,255,255,.8)`; `--brand-header-bg-blur: rgba(255,255,255,.6)`; `--brand-header-accent: linear-gradient(to right, #E9C100, #FB1B33, #6062D4, #00A4E3)`; `--brand-header-text: #000000` |
| Active nav item | class `text-header-accent`, the four-colour gradient clipped to text |
| Inactive nav item | class `text-header-inactive`, black 16 px / 400 |
| Shared buttons | grey pill `#D4D4D8`; black pills at 56 px and 22 px height; WhatsApp `#25D366` at 56 px |
| Shared accent | green `#04BD76` |

`#25D366` is WhatsApp's own brand colour. It stays as WhatsApp defines it and
is not a candidate for any Obenan token.

## Navigation

| Where | Live pattern |
|---|---|
| Home (Insights) | 64 px header with a top nav: Insights, Indexability, Discoverability, Reputation, ObiGEO, Location Intelligence. Generate Report, avatar and user name on the right. No sidebar |
| Inner sections | Hamburger menu, page title or breadcrumb, and section sub-links under the header |

Two patterns are live at once. Figma's Navigation page (`13210:118443`) is the
reference to compare against before any nav component is proposed. ObiGEO and
Location Intelligence appear in the live nav; this run has not yet confirmed a
green Figma page for either.

## Per section

| Live section | Path | Header | H1 size / weight | Link or CTA blue | Dominant text colour | Dominant radius | Figma page (green) |
|---|---|---|---|---|---|---|---|
| Home (Insights) | `/` | Top nav | 56 / 300 | `#4470DC` text links, 20 px / 300 | `#000000` | 24 px, then pill | ExtibQ Home page (AKA Insights) `14275:26615`; Navigation `13210:118443` |
| Indexability | `/user/indexability` | Hamburger, breadcrumb | 48 / 300 | `#3B82F6` | `#000000` (288) then `#11181C` (70) | 24 px (163), 16 px (107) | uhgpv Indexability Overview + Editing listing `0:1` |
| Discoverability | `/user/discoverability` | Hamburger, sub-links: Overview, Google Stats, Posts | 48 / 300 | `#3B82F6` | `#11181C` (97) | pill (65), 24 px (30) | ExtibQ Discoverability `13226:35305`; Google stats `13210:97057`; Posts `14010:144324` |
| Reputation | `/user/reputation` | Hamburger, sub-links: Overview, Emotion AI, Reviews, Campaigns, Tasks | 56 / 300 | `#3B82F6` (Monitor Campaign button, 72 px high) | `#11181C` (76) | pill (54) | ExtibQ Reputation overview `14485:55483`; Emotion AI `14485:76033`; Reviews `11926:115530`; Campaigns `12483:99078`; Tasks `11305:52526` |
| ObiGEO | `/user/obigeo/overview` | Hamburger, page title | 40 / 300 | `#4470DC` (Show all sources, Show all locations) | `#0F0F14` (50) and `#666666` (50) | pill (13), 3 px (9) | Not confirmed in this run |
| Location Intelligence | `/user/location-intelligence` | Hamburger, page title | 30 / 400 | none rendered | `#000000`, `#374151` | pill (10), 24 px (4) | Not confirmed in this run |

Section notes:

- Home: H2 sizes 26, 36 and 40 px at weight 300. Body 16/24 `#11181C`.
  Backgrounds mostly white, `#F7F7F7`, `#F9F9F9`. Radius also `24px 24px 0 0`
  on 7 elements.
- Indexability: section H2s at 48 px and a 28 px "Completion" H2 in
  `#0F0F14`. Primary button black on white, 24 px radius, 48 px high; disabled
  `#F3F4F6` with `#9CA3AF` text; chips white, 16 px radius, 60 px high.
  Success green `#1BC47D` on 42 elements, error `#EF4444` on 6.
- Discoverability: chart and card fills `#5788FC`, `#598AFF`, `#FFAD4A`,
  `#FE5B9A`. Weight 700 on 3 elements.
- Reputation: rating scale fills `#FF4A4A`, `#FF784B`, `#FFAD4A`, `#92C622`,
  `#1BC47D`. Radius 28 px on 2 elements.
- ObiGEO: observed neutrals (`#0F0F14`, `#1F1F24`, `#3D3D45`, `#6E6E78`,
  `#6B6B76`, `#F2F2F4`, `#E3E3E6`, `#5A6B80`), green `#0C8A55`, amber
  `#B96E00`, 3 px radius on 9 elements and a chat bubble radius
  `16px 16px 16px 4px`. Weights 500 and 600 appear. H2 at 18 / 600 for the
  account line.
- Location Intelligence: an assistant page ("How can I help you today?") with
  white suggestion cards, 24 px radius, `#374151` text.

## Drift

### Blues

| Value | Where live | Figma or audit reference |
|---|---|---|
| `#4470DC` | Home links, ObiGEO links | Matches Figma `text/text-link` and code theme `blue.buttonBg`; binding unverified |
| `#3B82F6` | Indexability, Discoverability, Reputation links and buttons | Matches Tailwind `blue-500`; no matching paint style found in the V1 file |
| `#2F6FDE` | Indexability, Discoverability, Reputation | none |
| `#2563EB` | Indexability, Discoverability | Tailwind `blue-600` |
| `#5788FC`, `#598AFF` | Discoverability fills | `#598AFF` is Figma "Ocean blue" and code `indigo.DEFAULT` |
| `#0066FF` | Defined only in `:root --brand-primary`; not seen rendered in this sample | code whitelabel `primaryColor` |

Five observed rows contain six distinct hex values: four section values
and two Discoverability fills. The last row is a separate definition.
Do not compare this tally directly to August's code audit or assume every
blue serves the same role. Recount with `node scripts/summarize-design-inventory.mjs`.

### Near-blacks and body text

`#000000`, `#11181C` (dominant body text on three sections), `#0F0F14`,
`#242424`, `#1F1F24`, `#3D3D45`, `#374151`, `rgba(0,0,0,.4)`,
`rgba(0,0,0,.6)`. Figma uses `#121215`, `#000000`, alpha black and
`#242424`; the design principles name `#0F0F14`.

### Secondary greys

`#757575` (Home only, 7 elements; Figma `text/text-default`), `#666666`
(brand book B-60; ObiGEO 50 elements), `#6B7280`, `#71717A`, `#9CA3AF`,
`#6E6E78`, `#6B6B76`.

### Greens

`#1BC47D` (Indexability success, rating top), `#04BD76` (shared accent),
`#92C622` (rating), `#0C8A55` (ObiGEO).

### Light surfaces

`#F7F7F7`, `#F9F9F9`, `#FAFAFA`, `#F0F0F0`, `#F3F4F6`, `#F2F2F4`, `#E3E3E6`,
`rgba(0,0,0,.03)`.

### Radius

| Live | Figma |
|---|---|
| 24 px dominates cards and primary buttons; pill (9999 px) dominates controls | 20 px inputs and cards, 40 px pill, `radius/radius-full` 16 px |
| Also rendered: 3, 6, 8, 12, 14, 16, 20, 28, 30 px, 50 %, `24px 24px 0 0`, `16px 16px 16px 4px` | My Account page also uses 6, 8, 10, 24, 30, 32 px |

### Heading scale

| Page | H1 |
|---|---|
| Home, Reputation | 56 px / 300 |
| Indexability, Discoverability | 48 px / 300 |
| ObiGEO | 40 px / 300 |
| Location Intelligence | 30 px / 400 |

Section H2s run 48, 40, 36, 32, 28, 26 and 18 px.

### Weights

300 and 400 everywhere. 500 and 600 on ObiGEO, 700 on Discoverability.

## Cross-check with the August 2026 audit

The [parity audit](../2026-08-unified-design-discipline/FIGMA_CODE_PARITY_AUDIT.md)
compared Figma with source code. This run compares Figma with what renders.

| Audit finding (August 2026) | Live on 2026-12-11 |
|---|---|
| `text-link #4470dc` equals code `blue.buttonBg`, a potential semantic mismatch | Home and ObiGEO show the first value. Three sections also show `#3B82F6`. A rendered hex does not identify its source. |
| Four competing blues | Six rendered values including two fills, one defined only; different scope |
| Six near-blacks in code, three in Figma | Nine near-black or black-alpha text values rendered |
| `text-default #757575` against brand B-60 `#666666` | Both render: `#757575` on Home, `#666666` on ObiGEO |
| `radius-full` 16 px against NextUI large 14 px | Live is led by 24 px and pill; 14 px renders on 6 Indexability elements |
| Stroke `#D6D6D6` matches theme | Not measured in this run (borders were not tallied) |

## Decision mapping

| Drift | Open decision | Note |
|---|---|---|
| Blues, near-blacks, greys, greens, light surfaces | DR-D05, core ink, canvas, text, link, hairline and status tokens | This file supplies observed values; contrast results and 375/1440 comparisons are still owed |
| Radius | DR-D08, radius roles for fields, tiles, boards and pills | Live 24 px and pill against Figma 20 px and 40 px pill |
| Header blur | DR-D06, blur and elevation | `--brand-header-bg-blur` is the only blur value seen |
| Heading scale | none open | Needs a new decision record |
| Navigation pattern | none open | Needs a new decision record |
| ObiGEO and older sections | DR-D05 | Compare the same roles against Common UI; ObiGEO is a candidate reference |

## Open questions

1. Which link blue is canon: Figma `#4470DC` or the `#3B82F6` used on three
   sections?
2. Which H1 scale is canon: 56, 48, 40 or 30 px?
3. Which sections use shared tokens, and which only match their values or override them?
4. Is the top nav on Home or the hamburger on inner pages the target pattern?
5. Are ObiGEO and Location Intelligence designed in a Figma file outside this
   run's six files?

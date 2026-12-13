# Emotion AI · what matches, what changed

[Dev Mode guide](README.md) · [Prototype](../Obenan-Emotion-AI-Figma.html) · [Source data](inventory.json) · [Review checklist](../../../../spec/learnings/testing-emotion-ratings.md)

**Ready for product review, not production sign-off.** The offline HTML keeps the main desktop dimensions and original artwork. It deliberately changes the chart, order of information and phone layout. The selected-period comparison, loading and retry states, and full keyboard and touch flows still need design review. No customer account was opened.

## Check the same question in both versions

| Where | V1 Figma | Offline proposal |
| --- | --- | --- |
| Monthly trend | Three coloured lines, one plotted scale. | One average across rated reviews, review counts on a separate scale and optional prior period. Check that the labels distinguish stars from volume. |
| Ranking | Rating variance table with percent fields. | Six locations at a time; last year → selected period → signed difference in stars. Check 4.30 → 4.44 = +0.14; no arrow, no zero for absent history. [Desktop](../comparison-1440.png) · [phone](../comparison-375.png). |
| Distribution, sources and replies | Separate table cards. | Open **More detail** for **Ratings and replies** and **Where reviews come from**. These summaries are not one-for-one copies of the original location-by-month matrix or velocity card. |
| Keywords | Three coloured segments, small white counts. | Same order and bar treatment, darker counts. Below 38 px the count hides; keep the exact numbers reachable in **Keyword counts by sentiment**. |
| Impressions and actions | Grids of cards by location. | Findings and priorities lead to reviews. Check that the branch and active filters carry through. Not evidence of a shipped workflow. |

## Material checks

- **Type:** Helvetica Neue Light 56/66 page, 32/38 section on desktop. Regular 16/20 row names, 14/18 addresses, 12/16 labels, 10/14 tiny counts. Phone variance shows 26 px Light at 100% line height; the HTML uses 26/30 so headings can wrap. Verify the installed face before comparing on a non-Mac system. Browser and system type are not dashboard tokens.
- **Depth:** 3% black on white, 60% white outline, 12 px surround, white well with 20 px corners. Desktop trend uses 32 px vertical and **33 px horizontal** inset; tables use 20 px. Figma’s Shadow 1 includes background blur 60 and four black layers (x=0; y/blur/alpha: 0/1/12%, 2/4/2%, 4/12/2%, 6/16/2%). Do not apply it to every surface. The HTML trend and chip wells use a lighter 0/6/8 shadow at 2%.
- **Selection:** the active navigation text uses a 67.317° gradient. Edit uses 81.640°. Both use #E9C100 at 0%, #FB1B33 at 28.978%, #6062D4 at 71.843% and #00A4E3 at 100%. The generic three-stop gradient in the older material study is not the navigation reference.
- **Charts:** ratings #FFAD4A, reviews #FE5B9A, V1 feedback #7480F8. For sentiment, positive #1BC47D, negative #FF4A4A and neutral #FFAD4A. The keyword bar is 22 px high with 40 px radii. Use white inset light (0/4/12 at 40%) and tinted drop shadows (0/10/20 at 8%, 0/4/10 at 24%, 0/2/4 at 16%). A white legend chip has an 8 px dot. Pair colours with text. Do not copy the source axis labels or assume all marks describe sentiment.
- **Icons:** 22 px help, 24 px refresh, 16 px direction arrows. All 28 inline SVG occurrences (27 unique byte sequences) in the HTML matched Figma design-context vectors by SHA-256. These include repeated legend artwork and historical identity. This is a byte check, not a licence, accessibility or brand approval. See [the catalogue](icons.md) for individual UI glyphs.


## Inspect the rendered proposal

Local browser, fictional data, **All 100**. Coordinates are CSS pixels from the viewport, not export edges. The 54 px desktop browser strip in the source is excluded.

| Viewport | What rendered | What to check |
| --- | --- | --- |
| 1728 × 1024 | Title (72, 104), 56/66 Light. Filters (40, 314), width 256. Trend (335, 314), 1280 × 486, radius 28, padding and gap 12. | The desktop origin, size and 32/38 heading match the source treatment. The data series differ. |
| 375 × 860 | Title (16, 88), 32/38 Light. Trend (16, 318), 343 × 604, radius 28, padding 12. Heading wraps to two lines. Ranking content width 303, names 14/18. | The chart fits the viewport. This is a deliberate reflow of the wide Figma chart, not its literal width. |
| 320 / 768 / 1440 wide | Trend width 288 / 736 / 1065. No document-level horizontal overflow at any of the five widths tested. | At 320 the heading takes three lines. Check overlap and label order again with translated copy. |

## Review priorities

Scores are review judgments out of ten for this HTML, not computed similarity percentages or app approvals. Follow the links to the relevant source lines.

| Area | Score | Keep or change next |
| --- | ---: | --- |
| Colour | 9 | Keep the [four stops](../Obenan-Emotion-AI-Figma.html#L471) and different angles. Verify contrast on the actual background. |
| Type | 9 | Keep the [phone line height](../Obenan-Emotion-AI-Figma.html#L642) for long titles; compare fallback font metrics. |
| Spacing | 9 | Retain the [33 px side inset](../Obenan-Emotion-AI-Figma.html#L582) on the desktop trend, not every well. |
| Components | 8 | Preserve [28 px chart corners](../Obenan-Emotion-AI-Figma.html#L538) versus 30 px desktop tables. Review the lighter shadow next to V1. |
| Responsive layout | 8 | Retain [inline labels](../Obenan-Emotion-AI-Figma.html#L678); verify long names and dates at large text sizes. |
| Dark theme | 0 | [Light only](../Obenan-Emotion-AI-Figma.html#L468). No alternate theme was established by this review. Out of scope. |
| Motion | 6 | [Transitions respect reduced motion](../Obenan-Emotion-AI-Figma.html#L305). Confirm focus and selection changes without animation. |
| Accessibility | 6 | Keep [visible focus](../Obenan-Emotion-AI-Figma.html#L25). The [phone help control](../Obenan-Emotion-AI-Figma.html#L646) loses its extended hit area. Enlarge the target without enlarging the 22 px glyph; verify touch dismissal. |
| Information density | 8 | Check zero, missing and tiny values via text, including [narrow segments](../Obenan-Emotion-AI-Figma.html#L549). |
| State coverage | 6 | Keep the [no-results recovery](../Obenan-Emotion-AI-Figma.html#L1906); design loading and retry states before production. |

At 40% black on white the text contrast is about 2.85:1. The proposal’s #676767 on white gives about 5.66:1. This comparison uses sRGB relative luminance on white; check translucent surfaces separately. It is not a full accessibility audit.

## Repeat the audit

1. Inspect page `14485:76033` in the [V1 file](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=14485-76033&m=dev). Compare the immediate children to the [23 frames and six notes](README.md). Check the visible title before relying on a duplicated layer name.
2. In each frame include nested and hidden instances with `findAllWithCriteria({types: ['INSTANCE']})`. Resolve each via `getMainComponentAsync()`. Count a placement only when there is no instance ancestor. Visibility considers ancestor flags and zero opacity, not clipping. Sizes are rounded. Check full keys, not labels, against the linked Kit, older V1, local definitions and published library entries. A matching set does not establish a variant.
3. Recount visible text and fills across the frames. The snapshot includes 3,142 visible text layers, including system chrome and mixed styles. Fill counts describe paint values and opacity, not composited pixels. The 375 nodes with variable bindings are not 375 distinct tokens. Review the 36 hover changes separately from the 20 Code Connect spot checks in `codeConnectEmpty`; neither demonstrates implemented click flows.
4. Re-export the [14 source PNGs](../README.md) at 1×. Thirteen matched the existing bytes; the trend was refreshed from 1288 × 493 to 1297 × 496. Its layout remains 1280 × 486. For vectors, compare the actual SVG bytes from design context with the catalogue and the decoded inline hashes in `embeddedVectors`. Retain the original art; do not copy private account imagery.
5. Open the offline HTML and repeat the viewport checks above and the [rating scenarios](../../../../spec/learnings/testing-emotion-ratings.md). From the repository root run `node --test tests/emotion*.test.mjs`, `node scripts/verify-workspace.mjs` and `shasum -a 256 -c MANIFEST.sha256`. These checks validate the saved evidence, not the current Figma file. Reinspect the live nodes after a source change.

## Evidence freshness

- Observed through: `2026-12-13`
- Source revision: `Figma ExtibQ2Swr89k1Wh13gKM7, page 14485:76033, read 2026-12-13`
- Re-verify on or before: `2027-03-13`

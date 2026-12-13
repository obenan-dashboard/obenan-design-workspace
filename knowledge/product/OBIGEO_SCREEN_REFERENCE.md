# ObiGEO in the merchant dashboard

**Screen-wide designer approval: not confirmed.** The product exists. There is
specific design evidence for part of Overview, not a verified design for the
whole dashboard. Do not use this screen to set the style of other sections.
Start with the [shared dashboard playbook](DASHBOARD_PLAYBOOK.md) for
source boundaries, component examples and the handoff after a context reset.

## Which task are you doing?

- **An independent Obenan dashboard artifact** (including a design-repo-only
  test): use the structural guide below and local design references. Do not
  read the app, other agents' drafts, private links or existing ObiGEO
  screenshots. Build with fictional data, offline. If the request is simply
  “make an ObiGEO artifact”, state that you are using this mode. Separate
  design choices from observed behavior; do not claim a pixel match.
  If the test is specifically about inventing a new layout from the general
  design language alone, skip the screen-specific instructions below as well.
- **An exact reproduction:** agree on the target screen, version and state.
  With appropriate access use a designated reference capture or demo fixture,
  not a live account. If it is missing, report that gap before claiming a
  match. For implementation verify [Common UI](../implementation/README.md).
- **A new concept:** the [May three-lens direction](../../reference/design-principles/DESIGN_PRINCIPLES_2026.md#part-iii-obigeo-product-primitives)
  explores a different surface. Only use its joined mirror layout when asked
  for that direction. Its routes and assistant list are not the dashboard spec.

## What a merchant sees

The following describes the 12 December implementation, not a new design
standard. Keep the module inside the dashboard. For a module-only prototype
start at the page title. Do not invent a branded app bar, reintroduce the
legacy wave or turn the merchant name into the page title.

1. **ObiGEO** — light page heading (40 px, weight 300). On the inner page
   the dashboard owns the menu; the module owns the tabs below the title.
2. **Overview → Competitors → Agent traffic → Published facts → Improve facts**.
   Keep the active tab underlined. Preserve order and accessible names at
   narrow widths; do not rename the last destination “Actions”.
3. **Business and Period** — labelled selectors under the tabs, with the
   selected scope below where available. Let controls wrap within the viewport.
4. **Overview** — explain when the check ran and when the next is due;
   surface pending decisions when there are any. In “What AI says about you”
   show **Discoverability → Indexability → Reputation**. Give each lens
   a compact score, a mark per answer and the count behind the percentage.
   Keep the three summaries in a row where they fit, then **one grouped table**:
   question and place on the left, a column per assistant actually asked,
   detail and permitted edits on the right. Keep “No answer” distinct from an
   unreadable response. Never hard-code a fixed trio from the concept.
5. Follow the questions with sources and history. Show the location breakdown
   for company or business scope, not an individual location. Answers open in
   a drawer. Only offer Add question for an eligible company and role.
6. **Competitors** — show tracking context, then comparable business cards
   with percentages, counts and changes. Preserve comparison history and
   the question-by-assistant evidence below. A single ranking does not
   explain how the comparison changed over time.

## Layout at reading size

These are observations from the pinned page, scope and question components
below, not global tokens or a new design approval. At a 16 px root size:

| Region | Desktop module example | Narrow adaptation |
| --- | --- | --- |
| Page frame | On a 1440 px module canvas: #F7F7F7, top 48 px, left 152 px, right 112 px. Leave 32 px after the page heading and 48 px after the tabs. | Insets clear the host's fixed controls. Don't add them twice or reserve space for absent controls in a standalone mockup. |
| Selection | Wrap the two labelled selectors with a 32 px gap. Show the selected scope 12 px below; separate major sections by 48 px. | Keep both labels and the full selected name readable. Period affects traffic; do not redate answers or facts. |
| Summaries | Three separate bordered white cards, 16 px apart; 22 px horizontal and 20 px vertical padding. Light 40/48 px figures. | Fit as many 260 px cards as available space allows; shrink to the container on a narrower screen. Keep the same reading order. |
| Questions | One white table, 24 px horizontal inset. Question and place first; mark the row and column headers. | Scroll inside the table, not across the page. A drawer must not hide its own close control. |

### Offline walkthrough

Use a fictional company with two locations and two assistants. Include a
question in each group. In Discoverability, ask “Where can I get sourdough
near Juniper Square?” Show a recommendation from Assistant A and a reply
without one from B: **1 of 2 (50%)**. Show two marks and a single row with
both answers. Open the row to inspect the two replies and return to it.
This tests the relationship between the marks, count and question, not
just the presence of three percentages.

| Change the fixture | Expected outcome |
| --- | --- |
| Add a third assistant to the check | Its own column appears. Do not invent a reply on questions it was not asked. |
| Asked but no response / received but unreadable | Distinguish “No answer” from not read. Neither is a measured negative. |
| Before first check / loading / failed load | Explain pending measurement / show progress / offer retry in context. No invented percentages. |
| Switch from company to one location | Preserve title and controls; scope changes even while loading. Hide the company breakdown and question editing. |
| Company viewer without edit rights | Keep the answers available; no Add question or edit controls. |

## Check the result

- At 1440, 768 and 375 px check the same scope and state. No page-wide
  horizontal overflow. Keep column labels available as the table scrolls.
  Verify long labels, keyboard access, Escape and focus return from details.
- Show a populated result, first check pending, loading, failure with retry,
  and a user who cannot edit. A missing result is not a zero score.
- For a blind comparison, build first. A separate reviewer can compare
  against the evidence below **after** the output is fixed. Record differences
  in layout, controls, evidence and states independently of branding.

### Repeatable structure check

For the **English, populated, module-only Overview** above, run the
[local browser check](../../scripts/check-obigeo-overview.js) as an
expression in the offline test browser at each width. Inspect the script
before running it. Use a trusted, isolated file or loopback demo only;
localhost by itself does not prove a demo is disconnected from live data.
It reads the rendered document without clicking or sending anything.

Use a visible H1, one navigation or tablist with links/buttons and a current
or selected Overview, then a “What AI says about you” heading. In the
questions table use scoped column headers, one `tbody` labelled with
`aria-label` per lens in summary order, and a scoped row header, answer
cells and a details cell per question. Record the six booleans and width.
A false value requires inspection, not a cosmetic change to pass the check.
For other languages, equivalent markup or an empty state, review manually.
Even all true does not prove visual fidelity, accessibility, correct numbers,
filter behaviour, branding or approval. Run the walkthrough as well.

## Evidence freshness

- Observed through: `2026-12-12`
- Source revision: `whole-brain 2331b0bf4b51c22d26f73e3a61bdfa4891c7641b`
- Re-verify on or before: `2027-03-12`

## Sources and limits for the reviewer

- **Design:** the “What AI says about you” section has a matching
  design reference in the implementation history. This is section-level evidence, not a Figma frame,
  sign-off for every tab or proof of deployment.
- **Figma:** no ObiGEO page was identified in the [six-file inventory](../../research/design/2026-12-product-figma-inventory/FIGMA_SOURCES.md)
  or the [Design Kit](https://www.figma.com/design/8QpdzNKUeLPAhBzcUkzeuV/)
  page list. This does not rule out nested frames or other files. The
  [older desktop navigation](../../research/design/2026-12-product-figma-inventory/screens/v1-dev-reputation/navigation--reputation-component-bar.png)
  and [mobile menu](../../research/design/2026-12-product-figma-inventory/screens/v1-dev-reputation/navigation--mobile-nav.png)
  are adjacent patterns only, not current logo or ObiGEO references.
- **Observation:** the [December landing check](../../research/design/2026-12-product-figma-inventory/LIVE_COMPARISON.md#per-section)
  postdates the [September map](UI_UX_KNOWLEDGE_DOC.md). Its measured heading
  agrees with [PageIntro](../../research/design/2026-12-product-figma-inventory/SMALL_DETAILS_BIG_SYSTEM.md#what-already-exists).
  A shared component does not make the entire screen a design standard.
- **Implementation** (restricted, not required for offline work): at
  the revision above check Overview and Competitors separately. The
  earlier audit pin `0e0080a5` is historical; do not combine revisions.
- **Visual evidence:** the Competitors test captures are not an Overview
  baseline. The latter remains unverified. Compare like-for-like on a
  designated local demo before claiming visual parity.

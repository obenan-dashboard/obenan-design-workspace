# Small details, big system

**ObiGEO gives us a place to start.** Its page title looks different from
Reputation’s, yet it is ObiGEO that uses the shared page heading. If we
made it match the older screen by eye, we could move it *away* from the
component the team already maintains.

Corrected repository edition · 12 December 2026 · Evidence and recommendations,
not a new design standard.

## What customers see and what the code explains

| Detail | ObiGEO | Elsewhere in the dashboard | What to check first |
|---|---|---|---|
| Page title | 40 px, weight 300 | Reputation 56/300, Indexability and Discoverability 48/300, Location Intelligence 30/400 | Which pages play the same role? The shared PageIntro uses 40/300. Check hierarchy and wrapping before changing any size. |
| Links and actions | “Show all” links use `#4470DC` | Home uses that blue too. Indexability, Discoverability and Reputation also show `#3B82F6` on links or buttons. | Compare text links to text links in the same state and background. Check older Tailwind utilities before defining another blue. |
| Meaning of colour | `#0C8A55` for an up-to-date check, `#0F0F14` and `#6E6E78` for text | A rating scale uses `#92C622`; a shared accent uses `#04BD76`. | All three ObiGEO values exist in the shared theme. A rating and a freshness check may need different treatments. Check binding, labels and contrast. |
| Missing information | No answer and an answer that could not be read have different messages. | The earlier comparison covered landing pages, not these states across the product. | Preserve that distinction when comparing empty, unavailable and pending states. |

The [December 11 landing views](LIVE_COMPARISON.md#per-section) establish
rendered values. The code below explains the heading, freshness and
missing-answer logic at the pinned revision. It does not prove which build was live.

## What already exists

The [dashboard dependency](https://github.com/obenan-dashboard/whole-brain/blob/0e0080a5082b64a956e399aac444b22cfd07aabd/services/obenan-frontend/apps/obenan-dashboard/package.json#L24) resolves to
[Common UI 0.33.0](https://github.com/obenan-dashboard/whole-brain/blob/0e0080a5082b64a956e399aac444b22cfd07aabd/services/obenan-frontend/yarn.lock#L4713-L4714).
[ObiGEO](https://github.com/obenan-dashboard/whole-brain/blob/0e0080a5082b64a956e399aac444b22cfd07aabd/services/obenan-frontend/apps/obenan-dashboard/src/modules/obigeo/internal/presentation/ObigeoPage.tsx#L73-L76) uses
[PageIntro](https://github.com/obenan-dashboard/obenan-js-commons/blob/172cdf606d2eddba0330c407ce020960eba30e1f/packages/common-ui/src/page-intro/PageIntro.tsx#L32-L35).
Its [tabs](https://github.com/obenan-dashboard/whole-brain/blob/0e0080a5082b64a956e399aac444b22cfd07aabd/services/obenan-frontend/apps/obenan-dashboard/src/modules/obigeo/internal/presentation/ObigeoTabs.tsx),
[drawer](https://github.com/obenan-dashboard/whole-brain/blob/0e0080a5082b64a956e399aac444b22cfd07aabd/services/obenan-frontend/apps/obenan-dashboard/src/modules/obigeo/internal/presentation/Drawer.tsx),
[states](https://github.com/obenan-dashboard/whole-brain/blob/0e0080a5082b64a956e399aac444b22cfd07aabd/services/obenan-frontend/apps/obenan-dashboard/src/modules/obigeo/internal/presentation/states.tsx) and
[reading indicator](https://github.com/obenan-dashboard/whole-brain/blob/0e0080a5082b64a956e399aac444b22cfd07aabd/services/obenan-frontend/apps/obenan-dashboard/src/modules/obigeo/internal/presentation/overview/ReadingMark.tsx#L12-L30)
reuse TabBar, SideDrawer, PillButton, StateCard and VerdictMark.
See the [shared exports](https://github.com/obenan-dashboard/obenan-js-commons/blob/172cdf606d2eddba0330c407ce020960eba30e1f/packages/common-ui/src/index.ts#L66-L90) and
[theme](https://github.com/obenan-dashboard/obenan-js-commons/blob/172cdf606d2eddba0330c407ce020960eba30e1f/packages/common-ui/src/theme/landing.ts#L26-L93). These links require repository access.
A [literal colour match](https://github.com/obenan-dashboard/whole-brain/blob/0e0080a5082b64a956e399aac444b22cfd07aabd/services/obenan-frontend/apps/obenan-dashboard/src/modules/obigeo/internal/presentation/overview/OverviewTab.tsx#L22-L50)
is evidence of a shared value, not proof the screen consumes a token.

## What the counts tell us

- **54,897 placements still lack attribution.** Of 67,038 placements across
  257 keys, 55,209 were initially labelled unattributed. Matching component
  keys to definitions in other files accounts for 312. The remainder is
  a tracing problem, not a backlog of 54,897 components to rebuild.
- **89 of 90 variables lack captured values.** All 89 are from
  [Onboarding](inventory/onboarding-dec-2025.md#file-level-styles-and-variables).
  The remaining [radius variable](OBSERVED_TOKENS.md#variables) is an alias.
  The export cannot tell us whether those 89 values exist in Figma.
- **Five observed rows contain six distinct blues.** One row groups
  `#5788FC` and `#598AFF` as fills. A separate variable, `#0066FF`, was
  defined but not seen in the sample. [Counting the table](LIVE_COMPARISON.md#blues)
  does not measure how many link colours we need.

Reproduce the counts from this checkout with
`node scripts/summarize-design-inventory.mjs`. The [script](../../../scripts/summarize-design-inventory.mjs)
reads the [exports](inventory/) and the historical table offline. It cannot
replay the original browser session.

## What to do next

Compare one link, one title and one missing-data state across the same
tasks in the [Design Kit](https://www.figma.com/design/8QpdzNKUeLPAhBzcUkzeuV/), the pinned library and a safe demo.
The original six-file run did not inventory the Kit itself. Separate existing
components, proposals and proven gaps. Do not standardise colours, elevation
or radii until [DR-D05/06/08 validation](../../../knowledge/design/validation/DR-D05-D06-D08_VALIDATION_RESULT.md)
has run and the owner has decided. [Start the evaluation](CODEX_DESIGN_CONSISTENCY_EVALUATION_PROMPT.md).

**Use isolated demos only.** [Listing completeness can be saved on page load](https://github.com/obenan-dashboard/whole-brain/blob/0e0080a5082b64a956e399aac444b22cfd07aabd/services/obenan-frontend/apps/obenan-dashboard/src/hooks/useListingPercentage.ts#L869-L888).
We do not know whether that happened during the earlier visit. No customer
session is needed to reproduce this review.

## Evidence freshness

- Observed through: `2026-12-12`
- Source revision: `December inventory 7763619; dashboard 0e0080a5082b64a956e399aac444b22cfd07aabd; Common UI 172cdf606d2eddba0330c407ce020960eba30e1f`
- Re-verify on or before: `2027-03-11`

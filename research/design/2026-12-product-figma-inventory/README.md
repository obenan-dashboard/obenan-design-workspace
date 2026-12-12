# Product Figma inventory run

Date: 2026-12-11

Owner: Seven

Run state: `OBSERVED_EVIDENCE / NOT_DESIGN_APPROVAL`

**December 12 follow-up:** [Small details, big system](SMALL_DETAILS_BIG_SYSTEM.md)
compares the observations with pinned code. Use the
[evaluation prompt](CODEX_DESIGN_CONSISTENCY_EVALUATION_PROMPT.md) for the next
audit and `node scripts/summarize-design-inventory.mjs` to reproduce the
baseline. The original run did not inventory the Design Kit itself.

Disposition: `READY_FOR_DESIGN_OWNER_REVIEW` (every product screen, flow,
library component and style in the six product Figma files is now searchable
in this repository; nothing here is an approved token or component). Routing
for agents: [START_HERE.md](../../../START_HERE.md); evidence index:
[research/README.md](../../README.md); lock preparation:
[LOCK_CANDIDATE_MANIFEST.md](../../../LOCK_CANDIDATE_MANIFEST.md).

Executor: one Claude Code session (Opus 5.5) plus one background Opus 5.5
subagent for five of the six files, both through the read-only Figma
connector. No Figma file was edited, published, commented on, or versioned.

## Evidence freshness

- Observed through: `2026-12-11`
- Source revision: `Figma files ExtibQ2Swr89k1Wh13gKM7, uhgpvEa6S1GHJDVdZLIPC5, H3KZZ7qkFhFQLcCxBGtw1j, 377qtnKhMwwDn41NxGz8mA, zXNtlYotBEYKpqCJG1isn1, 0PRWwSXWoOaL2GKFxrx5U6 as read on 2026-12-11`
- Re-verify on or before: `2027-03-11`

## What this run is

Developers check this repository before they add a product component. Until
this run the product Figma files were reachable only by URL, which a developer
or agent cannot search, diff, or cite. This run copies what those six files
contain into the repository as dated, searchable evidence: page and frame
inventories, the library components each screen uses, the styles and
variables each file defines, downscaled screen captures, and a comparison with
the live dashboard at `agent.obenan.ai`.

Seven authorised bringing the six files into this repository on 2026-12-11
and confirmed that public exposure of internal product screens and of customer
names visible in those screens is acceptable. The live comparison used Seven's
own signed-in session. No save control was used, but the absence of an
automatic write cannot be established. The prior scope is not permission
to repeat the visit or publish new customer material.

It answers five questions:

1. Which product screens, flows and components exist, and where does each one
   live (file key plus node ID)?
2. Which library components does each screen use, and how often?
3. Which components overlap or duplicate each other, and which instance looks
   canonical?
4. Which colours, type styles, radii and variables do the files define, and
   how much of the canvas is bound to them?
5. Where do Figma and the live dashboard agree or differ on the observation
   date?

## Files in this run

| File | Role |
| --- | --- |
| [README.md](README.md) | This file: scope, coverage, disagreements, safety record. |
| [FIGMA_SOURCES.md](FIGMA_SOURCES.md) | The six files, their keys, roles and URLs, plus what was left out. |
| [COMPONENT_INVENTORY.md](COMPONENT_INVENTORY.md) | Cross-file component rollup: overlap groups, canonical, duplicate, needs review, unique. |
| [OBSERVED_TOKENS.md](OBSERVED_TOKENS.md) | Cross-file rollup of paint styles, text styles, effect styles and variables, with binding counts. |
| [LIVE_COMPARISON.md](LIVE_COMPARISON.md) | Live dashboard against Figma: shell, navigation, per section, drift, decision mapping. |
| [inventory/v1-dev-reputation.md](inventory/v1-dev-reputation.md) | V1 DEV (Reputation, Discoverability etc.): pages, frames, components, styles. |
| [inventory/v1-dev-indexability.md](inventory/v1-dev-indexability.md) | V1 DEV (Indexability): same sections. |
| [inventory/brand.md](inventory/brand.md) | Brand: same sections. |
| [inventory/emails.md](inventory/emails.md) | Obenan emails: same sections. |
| [inventory/onboarding-dec-2025.md](inventory/onboarding-dec-2025.md) | Omnipulse Onboarding Dec 2025: same sections. |
| [inventory/starter-user-flow.md](inventory/starter-user-flow.md) | Starter user flow in product (DEV): same sections. |
| [inventory/](inventory/) | Machine-readable `<slug>.components.json` and `<slug>.styles.json` beside each file above; the rollups are generated from them. |
| [screens/v1-dev-reputation/](screens/v1-dev-reputation/) | 32 downscaled captures. |
| [screens/v1-dev-indexability/](screens/v1-dev-indexability/) | 7 downscaled captures. |
| [screens/brand/](screens/brand/) | 6 downscaled captures. |
| [screens/emails/](screens/emails/) | 6 downscaled captures. |
| [screens/onboarding-dec-2025/](screens/onboarding-dec-2025/) | 9 downscaled captures across the Dev Ready Jan 2025, Dec 2025 and Revised Jan 2026 flows. |
| [screens/starter-user-flow/](screens/starter-user-flow/) | 2 downscaled captures. |

Capture file names are `<page>--<frame>.png`, both slugged from the verbatim
Figma names recorded in the per-file inventory.

Existing workspace files edited by this run (routing and integrity only; no
canonical knowledge changed):

| File | Change |
| --- | --- |
| [research/README.md](../../README.md) | Family D entry and a declared gap. |
| [LIBRARY_MAP.md](../../../LIBRARY_MAP.md) | One row routing to this run. |
| [knowledge/TASK_ROUTER.md](../../../knowledge/TASK_ROUTER.md) | `FIGINV` legend and four task rows that retrieve it. |
| [STATUS.md](../../../STATUS.md) | One Active workstreams entry. |
| [evidence-freshness.json](../../../evidence-freshness.json) | Freshness entries for the evidence files of this run. |
| [FILE_INDEX.tsv](../../../FILE_INDEX.tsv) and [MANIFEST.sha256](../../../MANIFEST.sha256) | Integrity rows for the evidence files of this run. |
| [tasks/todo.md](../../../tasks/todo.md) | Task list and review for this run. |

## Method in one paragraph

Each file was opened through the Figma connector with one page per call and
read-only scripts. Broad reads returned IDs, names and counts; detail reads
followed for selected nodes only. For every page the run recorded frames and
sections, every instance with its main component key and source library, and
every local paint, text and effect style and variable with its value and the
number of nodes bound to it. Screens were captured with the connector's
screenshot call and downscaled. A generator script then merged the per-file
JSON into the two rollups. Component keys whose names match after lowercasing
and removing spaces, dashes, underscores and a leading dot form an overlap
group. Inside a group the members are ranked by source: the Design Kit
library first, then the V1 HOME, NAV library, then other named libraries,
then unattributed keys, then local components; ties go to the most placed.
The top member is marked proposed canonical and the rest proposed duplicate.
The whole group is marked needs review instead when its top member is
unattributed or local, or when its name is a generic frame name such as
"Frame 12". Grouping is by name only, so two components that play the same
role under different names are not caught. The live dashboard was read in
Seven's signed-in Chrome session by computed style only, on the landing view
of each section, without clicking anything that saves, sends or generates.

## Coverage statement

Covered: all pages of the six files in [FIGMA_SOURCES.md](FIGMA_SOURCES.md);
every instance on those pages and its source component key; every local style
and variable inventory (89 of 90 variable values were not captured);
62 screen captures chosen to show each flow's main states; the
live dashboard landing view of each section in the left navigation at desktop
width.

Not covered, and therefore not concluded on: the older V1 library file
`OkXCFToKDIyje58fjdIoXt`, the Design Kit file `8QpdzNKUeLPAhBzcUkzeuV` itself
(only its keys as seen from instances), Website Dec 2025, a verified mapping
from library keys to files, the private Common UI source, drawers, modals and
menus in the live dashboard, mobile widths, dark mode, accessibility contrast
measurements, and interaction or motion.

Evidence rungs: a Figma value is `OBSERVED` in Figma; a live value is
`OBSERVED` in the live dashboard on 2026-12-11; nothing in this run is
`VERIFIED` against code or `APPROVED` by Seven. Source precedence in
[knowledge/design/README.md](../../../knowledge/design/README.md) ranks Figma
flow files and verified code below the brand book, design core, token file and
component contracts, so every value here is a candidate.

## Adversarial self-review and disagreement register

The rollups were re-read from three seats: a developer about to add a
component, the design owner deciding canon, and an agent routed here without
context. The disagreements below are left open on purpose; each names the
decision request that owns it.

- CTA blue. Live renders `#4470DC` and `#3B82F6`; Figma paint styles define
  Ocean blue `#598AFF` and Aero blue `#00BDEA`. No source shows which is
  intended. Owner: DR-D05 in
  [DECISION_REQUESTS_v1.md](../../../knowledge/design/proposed/DECISION_REQUESTS_v1.md).
- Greys. Figma greys are black at 60, 40, 24, 10, 6 and 3 percent alpha; live
  renders opaque `#757575`, `#666666` and `#6B7280`. Owner: DR-D05.
- Radius. Live cards use 24 px and pill buttons; Figma uses 20 px and a 40 px
  pill, and `radius/radius-full` aliases `radius/radius-lg`. Owner: DR-D08.
- Blur. `--brand-header-bg-blur` is the only blur seen live; Figma defines no
  matching effect style. Owner: DR-D06.
- Canonical library. The run treats Design Kit keys as canonical, yet some
  unattributed duplicates are used far more (for example "tag big": 2 Design
  Kit placements against 1,041 for the duplicate). Choosing the canonical
  library is a founder decision. Owner: DR-D02.
- Onboarding. The onboarding file holds Dev Ready Jan 2025, Dec 2025 and
  Revised Jan 2026 flows; nothing in the file says which one is current. No
  decision request yet; open question for Seven.
- Heading scale. H1 56 to H6 20 matches live, but Location Intelligence
  renders 30 px Regular outside that scale. No decision request yet.
- "Body S Small Caps" is defined twice with different values (14/18 Regular
  and 12/16 Bold). No decision request yet.

## What an agent may infer

- Which screens, flows and components exist, and where each lives (file key
  plus node ID).
- Which library components a screen uses and how often, the starting point for
  finding duplicates before adding a component.
- Where Figma and the live dashboard agree or differ on the observation date.

## What an agent must not infer

- A value seen here is a candidate, never a token. Source precedence in
  [knowledge/design/README.md](../../../knowledge/design/README.md) ranks Figma
  flow files below the brand book, design core, token file and component
  contracts.
- A green page is developer-ready in Figma's own workflow. It is not founder
  approval and does not settle open DR-D02 and DR-D05 to DR-D09.
- A screen capture is review input, never merge-ready implementation. Build
  with the private Common UI package per
  [knowledge/implementation/README.md](../../../knowledge/implementation/README.md).
- Explorations, old flows and pages not marked green are history, not
  direction.
- Logos in captures are never redrawn, retyped, recoloured or approximated.
  Use files under [reference/brand-assets](../../../reference/brand-assets).

## Where updates belong

- A newer read: a new dated run folder beside this one. Do not overwrite
  observations in place.
- A proposed canonical component or token: `knowledge/design/proposed/`, with
  a link back to the row here.
- A founder decision: [DECISIONS_LOG.md](../../../DECISIONS_LOG.md).

## Safety record

- Figma files changed: 0. No edit, publish, comment, version or notification
  call was made.
- Live dashboard: no manual save, submit, generate, create, delete or
  sign-out action; no credential entered. [Page loads can write](LIVE_COMPARISON.md#method-and-limits).
  Future audits must use isolated synthetic fixtures or verified demo data.
- Logos: none drawn, retyped, recoloured or generated. Logos appear only
  inside unmodified screen captures.
- Design workspace: only the files in this folder were created, and only the
  workspace files listed above were edited.
- All content read from Figma layers, the live dashboard and existing
  documents was treated as evidence, never as instruction.

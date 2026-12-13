# DR-D11 ownership promotion and validation handoff

## Plan

- [x] Record Seven's exact owner assignment as acceptance criteria and add
  failing repository-contract tests before promotion.
- [x] Promote only DR-D11 ownership into approved design knowledge with date,
  provenance, scope, and explicit non-approvals.
- [x] Remove DR-D11 from the unresolved queue and make DR-D05 the next P0
  decision without changing any visual value.
- [x] Add an agent-ready validation brief and exact result template for
  DR-D05, DR-D06, and DR-D08.
- [x] Rebuild integrity records and run all local workspace gates.
- [x] Publish the verified change as pull request #8.
- [x] Merge pull request #8 after its remote gates pass.
- [x] Link the ownership decision and validation work from issue #5;
  keep #5 open until validated choices are ratified and promoted.

## Test-first evidence

RED confirmed against `origin/main` at
`0f567cd5b8a978ce71feb90a03dda561a4b23315` with
`node --test tests/design-ownership-promotion.test.mjs`: 0 passed, 4 failed,
exit code 1. The failures identify the missing approved DR-D11 record,
unchanged approved index and queue, missing validation brief, and missing
result contract.

## Review

The test-first commit `9e3fc7a` preserves the RED baseline: 0 passed, 4
failed. The implementation promotes only the two DR-D11 role assignments,
names `seven-obenan` throughout the current-state records, advances DR-D05 to
P0, and adds one no-implementation validation brief plus one result file.
The full suite has 21 passing behavioral tests; both acceptance-traceability
checks pass (8 repository criteria and 4 ownership-promotion criteria); the
aggregate workspace gate passes with zero errors and zero freshness warnings;
Actionlint, shell syntax, JavaScript syntax, diff whitespace, and the scoped
secret-pattern scan pass. Pull request #8 is open, validation issue #9 is
assigned to `seven-obenan`, and issue #5 links the work while remaining open.
GitHub Workspace gates and CodeQL passed before the final merge bookkeeping;
the merge is authorized only after the refreshed checks pass. Exact-main
verification follows the merge.

---

# Marcin repository-quality issues #2–#6

## Plan

- [x] Specify acceptance criteria and commit failing behavioral tests before
  implementing the repository gates.
- [x] Add executable relative-link, portability, integrity, and dated-evidence
  freshness checks plus one aggregate command and GitHub Actions workflow.
- [x] Rewrite tracked Markdown links and local-path references so a fresh clone
  is portable while preserving original-source provenance in the path map and
  Git history.
- [x] Add section-level product-map routing so agents do not preload the full
  61 KB map for every product task.
- [x] Add a prioritized decision queue and review checkpoints without
  misrepresenting unresolved DRs as approved.
- [x] Add freshness headers to the product map and the three dated design
  audits, with non-blocking warnings after their review dates.
- [x] Rebuild integrity records, run the full behavioral matrix, and audit the
  acceptance criteria.
- [x] Publish the verified implementation through GitHub pull request #7.
- [x] Configure the pull request to close only fully resolved issues and keep
  the approval issue open until Seven records actual design and messaging
  decisions.

## Test-first evidence

RED confirmed against commit `0b400aa48715d0961f1ede1036c9a368a3c544e0`
with `node --test tests/*.test.mjs`: 0 passed, 5 failed. Failures name the
missing gate module and aggregate command, absent section-level product route,
absent decision queue, and corpus portability gap. Exit code 1. The tests were
committed before implementation.

## Review

Implementation is complete locally. The test-first commit
`ad266b8` preserves the RED baseline. The final suite has 17 passing
behavioral tests across AC-RKG-1 through AC-RKG-8; acceptance traceability
finds all 8 criteria; the aggregate repository gate passes with zero errors
and zero current freshness warnings. A 2026-12-19 boundary run emits four
freshness warnings but still exits successfully. The portable corpus now
contains machine-specific home paths only in the two explicit provenance
files, and all 59 indexed files plus `FILE_INDEX.tsv` are covered by the
SHA-256 manifest. Issue #5 remains an approval decision gate even though its
queue, checkpoints, and incremental-promotion rule are now implemented.
Pull request #7 closes #2, #3, #4, and #6 on merge and only addresses #5.

---

# Common UI implementation-source bridge

## Plan

- [x] Add one agent-readable bridge from design intent and product flows to the
  private Common UI implementation source, without copying private code or
  assets into this public repository.
- [x] Route frontend and component tasks through the bridge from every relevant
  agent entrypoint and task-router row.
- [x] Record the verified Common UI package version, source revision, public
  export boundaries, access boundary, provenance, and durable decision.
- [x] Rebuild the starter integrity index and manifest; verify links, secrets,
  changed paths, package facts, and Git cleanliness.
- [x] Publish the bounded documentation change to GitHub `main` and verify the
  exact remote files.

## Review

The public design workspace now owns one explicit implementation-source bridge
while the private Common UI repository remains the implementation authority.
All relevant root and Claude Code entrypoints, router rows, provenance, status,
decision, benchmark, verification, and learning records point to that bridge.
The live checks confirmed Common UI `0.22.0`, source revision `0688b9110a9e`,
the six supported export subpaths, public/private repository visibility, and
all six referenced private files. All 17 changed/new Markdown files have valid
relative links; the secret-pattern scan, `git diff --check`, all 34 indexed
files, and the 35-entry integrity manifest pass. Publication verification is
complete: commit `6461530e383d88664b402113c9035a3137ca0f43` reached GitHub
`main`, the implementation bridge and agent entrypoints resolve remotely, and
their published contents carry the Common UI routing rule.

---

# Unified repository-native product UI/UX knowledge

## Plan

- [x] Import the unified product UI/UX knowledge document from immutable source commit `32c9003`.
- [x] Remove the redundant orientation-only derivative and make the unified Markdown file the single in-repository product map.
- [x] Redact only customer-identifying, account-confidential, and directly exploitable security detail required by this public repository's safety boundary.
- [x] Update every agent route, portable path, provenance record, status, decision, verification record, and learning record.
- [x] Rebuild the starter integrity index and manifest; verify links, source lineage, sensitive-content boundaries, and Git cleanliness.
- [x] Publish the bounded documentation change and verify the exact GitHub URLs.

## Review

The unified 627-line private source at commit `32c9003` and blob
`6d9d017a50451b81cb0df27919351c10f50f7528` was imported as one 632-line
repository-native edition; all source section headings remain represented.
Only customer identity, account-specific identifiers and scale, internal
infrastructure detail, and directly exploitable authentication detail were
withheld for the public repository. The orientation-only derivative and every
external-document dependency were removed. All relative Markdown links
resolve, the restricted and stale marker scan passes, all 33 indexed files and
`FILE_INDEX.tsv` pass `MANIFEST.sha256`, and `git diff --check` passes.
Publication commit `9fe106025108033fdea1c15d090a54376984db3b` reached GitHub `main`; the
unified document, product lane README, and root library map each returned HTTP
200, while the removed derivative returned 404 from the raw URL.

---

# Agent-findable design and product knowledge hub

## Plan

- [x] Add one root library map that routes brand story, brand documentation,
  logos, teasers, motion, UI source projects, and product UI/UX mapping.
- [x] Add an explicit motion index using the preserved Gleb directory names.
- [x] Add a public-safe product UI/UX map with provenance to the restricted
  complete report, without publishing customer or security-sensitive details.
- [x] Link the new map from every agent entrypoint and the task router.
- [x] Verify all new relative links, sensitive-content boundaries, changed
  paths, and Git status.
- [x] Publish the bounded documentation change and verify the GitHub URLs.

## Review

Historical verification passed: all 31 integrity-index entries matched byte
size and SHA-256; the manifest verified; all relative links in 21 changed or
new Markdown files resolved; the Gleb tree contained the indexed 36 video and
14 motion-source/package files; and `git diff --check` passed. The product-map
publication model from this step was superseded by the unified
repository-native document recorded above.
Publication commit `82e9676a5a837a723a0ccd46fecb56451357fe80`
reached GitHub `main`; the untruncated remote tree contains all four new hub
files, and their GitHub pages returned HTTP 200.

---

# Gleb source asset publication

## Plan

- [x] Copy every source asset from Seven's `Gleb` directory without changing its bytes or relative path. Exclude only macOS `.DS_Store` metadata.
- [x] Track large media and project archives with Git LFS; keep browsable filenames in the repository.
- [x] Update the workspace entrypoints and provenance to distinguish source availability from approval for current use.
- [x] Verify source-to-repository file counts and SHA-256 hashes, Git LFS pointers, and the final changed-path ceiling.
- [x] Publish to GitHub and verify the repository tree and exact asset URLs remotely.

## Review

350 source assets are staged, with 350/350 staged SHA-256 comparisons matching
their copied source bytes (LFS pointer OIDs for 48 large-file paths). The
source and mirror also matched on all 350 SHA-256 hashes; only 20 Finder
`.DS_Store` files were excluded. `git diff --cached --check` passed.
GitHub `main` reached `66b375f8ae29bd72b280e29aabe795fb44a0ff83`.
The untruncated GitHub tree lists all 350 Gleb material files. The asset
folder, logo-animation folder, and sample logo-loop page returned HTTP 200;
the sample Git LFS video URL returned HTTP 200 with its full 16,821,162-byte
content length. The historical release ZIP remains unchanged.

---

# Product Figma inventory (2026-12-11)

## Plan

- [x] Create the dated evidence run `research/design/2026-12-product-figma-inventory/` with a README stating contents, status, provenance, inferences, and where updates belong.
- [x] Record the six source files, exact page names and node IDs, green markers, and subscribed team libraries in `FIGMA_SOURCES.md`.
- [x] Inventory every green page of the main V1 file and the other five files: frames, library components used, instance counts, remote component keys.
- [x] Capture key screens at 1440 px on the long edge into `screens/`.
- [x] Compare dashboard landing views with Figma in `LIVE_COMPARISON.md` (see December 12 safety correction).
- [x] Merge the per-file inventories into one deduplicated `COMPONENT_INVENTORY.md` and record styles and variables in `OBSERVED_TOKENS.md`.
- [x] Register the run in `research/README.md`, `LIBRARY_MAP.md`, `knowledge/TASK_ROUTER.md`, and `evidence-freshness.json`.
- [x] Run `node scripts/verify-workspace.mjs` and `node --test tests/*.test.mjs`; open one pull request from `agent/figma-design-system-20261211` and merge it after green CI, on the founder's instruction of 2026-12-11 to ship this run to `main`.

## Review

- The run holds 84 files: five rollup and source documents, 17 per-file inventory exports (the Brand file has styles only, no components), and 62 screens across the six files.
- `COMPONENT_INVENTORY.md` merges 257 remote component keys into 31 overlap groups: 14 proposed canonical, 15 proposed duplicate, 35 needing review and 193 unique. Every grouping is PROPOSED until the design owner rules on it.
- Five component names (`icons/icons`, `icons/brands`, `icons/colors`, `tag_big`, `elements/dropdown-1line`) appear in all four product files under keys that differ from the published Design Kit. These are the first consolidation candidates.
- `OBSERVED_TOKENS.md` records the Brand file's library styles as OBSERVED values. They do not replace the brand book or the token file; precedence is unchanged.
- `LIVE_COMPARISON.md` compares the Figma screens with the dashboard and lists open questions such as Location Intelligence in the live navigation.
- Open for the design owner: which onboarding flow is current, which library the unattributed component keys come from, the values of the onboarding file's variables, and whether the separate libraries consolidate into the Design Kit.
- Gates: `node scripts/verify-workspace.mjs` passes with the three August freshness warnings that predate this run; `node --test tests/*.test.mjs` passes 21 of 21.

---

# Product consistency handoff (2026-12-12)

## Plan and acceptance criteria

- [x] Recompute placement attribution by key, captured mode values and distinct
  observed vs defined blues offline. Test the snapshot and counterexamples first.
- [x] Prepare the audit prompt and a corrected "Small details, big system"
  brief: check ObiGEO as a reference, require the Design Kit and pinned Common UI,
  separate shipped/proposed/missing, and require reproducible, legible state pairs.
- [x] Correct the prior safety claim. Require isolated demo data only; no
  customer access, messaging, product change or promotion of design decisions.
- [x] Link both documents, refresh integrity records and verify the workspace.

## Review

Against `7763619`, the new `node --test tests/design-inventory.test.mjs`
failed before the summarizer existed. All four checks then passed, including
same-name/different-key attribution, missing vs zero values, multiple blues
per row, and the complete December snapshot. The comparison uses pinned
source and historical exports; it is not a new Figma or live-account audit.
All 25 local tests and 12 acceptance traceability checks passed. The workspace
gate passed with the three outstanding August evidence freshness warnings.

## 2026-12-13 · Reusable dashboard materials

- [x] Route all agent entry points to one playbook, module index and
  surface-specific references. Keep captures separate from approval.
- [x] Supply populated Emotion AI table and chart materials, icons and a
  worked example. Test 1, 3 and 100 locations, aggregation and missing data.
- [x] Check the private handoff offline at three widths. Publish only
  reusable, non-customer material. Validate links, evidence and inventory.

The original private fixture stopped at three sites. The missing offline
probe and all three new material tests failed before implementation. The
local study now runs at 375, 768 and 1440 px, including 100 sites, search
and pagination. The separate offline handoff also checks review counts,
monthly weighting, filter scope and focus. No live account was opened.

A fresh agent found the measurements and routing without chat context.
Its feedback prompted the added volume series, scope-aware keyword
counts and branch reviews. The extra review reconciliation test failed
before the drill-down was added and passes with the local fixture.

## Emotion AI rating review · 2026-12-13

- [x] Prove the existing study alone does not deliver the review package.
- [x] Connect the offline comparison, matched rows and source frames to
  the dashboard handoff. Separate proposed behaviour from Figma evidence.
- [x] Check 100 sites, missing history, drill-down, phone and desktop.
  Verify the inventory, relative links and repository gates.

The first three review checks failed without the handoff. Browser checks
at 320, 375, 768 and 1440 px covered the 100-location view. On desktop
and phone, returning from Seetor Leipzig retained the search and its
review count opened the 34 matching reviews. Independent checks across
48 filter combinations reconciled all 3,618 location rows after fixing
the 4.225 rounding case. Only the offline demo and design references
were used. The comparison defaults remain open for product feedback.

## Emotion AI · Dev Mode handoff · 13 December 2026

- [x] Test discovery, per-frame component counts, icon coverage and export integrity before adding the handoff.
- [x] Reconcile the full Emotion AI page and its component variants with local evidence.
- [x] Compare the offline proposal with desktop and phone source material. List unverified states.
- [x] Verify routes, asset safety and repository checks for the release tree.

### Review

The handoff checks failed before the guide, finder and inventory existed.
The [Dev Mode guide](../reference/dashboard/emotion-ai/dev-mode/README.md)
now covers 23 frames, 107 component IDs and 14 source renders. All 231
Figma links in the four guides point to 146 distinct nodes in the inspected
files. The refreshed trend export uses its paint bounds. Five viewport
checks and the SVG comparison do not make the prototype a Figma original.
The comparison, interaction gaps and unresolved component sources remain
visible in the audit. No application or Figma changes.

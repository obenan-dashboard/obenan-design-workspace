# Knowledge index

Layer 1 routing file. It lists the operating documents and points to the
evidence library; it adds no rules. Current workspace state:
`../STATUS.md`. The historical proposed-core hashes are in
`../LOCK_CANDIDATE_MANIFEST.md`. Task bundles: retrieve one row from
[TASK_ROUTER.md](TASK_ROUTER.md) (do not preload it).

Cross-family retrieval: [`../LIBRARY_MAP.md`](../LIBRARY_MAP.md).

## Layer 2: operating core

| File | What it is | Status |
| --- | --- | --- |
| [messaging/proposed/MESSAGING_CORE_v2.md](messaging/proposed/MESSAGING_CORE_v2.md) | North star, customer tension, story roles, voice, language families, claim-state ladder, fast tests | PROPOSED; DR-01 to DR-06 open |
| [design/proposed/DESIGN_CORE_v1.md](design/proposed/DESIGN_CORE_v1.md) | North star, conditional arrival test, seven principles, constants, surface matrix, grammar, pattern classes, proposed design-quality checklist | PROPOSED; DR-D11 role assignment approved, other DR-D* items remain open |
| [messaging/proposed/DECISION_REQUESTS_v2.md](messaging/proposed/DECISION_REQUESTS_v2.md) | Messaging decisions and promotion sequence | FOUNDER DECISIONS REQUIRED |
| [design/proposed/DECISION_REQUESTS_v1.md](design/proposed/DECISION_REQUESTS_v1.md) | Design decisions (founder) and validations (design owner, technical) | DR-D11 role assignment approved; remaining decisions awaiting evidence or decision |

## Layer 3: task-specific application

| File | Use for |
| --- | --- |
| [messaging/proposed/APPLIED_MESSAGING_GUIDE_v2.md](messaging/proposed/APPLIED_MESSAGING_GUIDE_v2.md) | Copy hierarchy, surface patterns, claim gates, locale requirements, checklists |
| [messaging/proposed/EVIDENCE_APPENDIX_v2.md](messaging/proposed/EVIDENCE_APPENDIX_v2.md) | Messaging audit trail, evidence states, product-proof gates |
| [design/proposed/APPLIED_DESIGN_GUIDE_v1.md](design/proposed/APPLIED_DESIGN_GUIDE_v1.md) | Per-surface application, examples, observed failure patterns, cross-cutting contracts, full pattern register |
| [design/proposed/TOKEN_COMPONENT_CONTRACT_v1.md](design/proposed/TOKEN_COMPONENT_CONTRACT_v1.md) | Precedence, token families, Figma-to-code mapping, component taxonomy and states, motion, parity, migration, tests |
| `../reference/design-principles/` | Surface rules treated as current or draft: product UI, website, assets, brand-emotion spec (draft), imagery register |

## Approved knowledge

`messaging/approved/` and `design/approved/` hold founder-approved canon only.
The design lane now contains the bounded DR-D11 ownership record; it does not
approve visual values. Lane rule: [messaging/README.md](messaging/README.md);
promotion steps: `../LOCK_CANDIDATE_MANIFEST.md`.

## Product UI/UX observations

For artifacts and reviews, start with the
[dashboard playbook](product/DASHBOARD_PLAYBOOK.md). It distinguishes
independent builds from reproductions and new concepts.

[`product/README.md`](product/README.md) routes to the single unified dated
product-surface map. It is observed evidence, not proposed or approved design
canon. The repository-native edition declares the limited customer,
infrastructure, and security redactions required by this public repository.

## Frontend implementation source

[`implementation/README.md`](implementation/README.md) connects product and
design intent to the private `@obenan-dashboard/common-ui` package. Frontend
agents must use that bridge to verify supported components, tokens, exports,
examples, and package state before introducing a local component or variant.
The bridge copies no private code and grants no implementation or release
authority.

## Layer 4: evidence library

Retrieve through [../research/README.md](../research/README.md), which maps
every artifact (messaging and design families separate) with its question,
scope, cutoff, limitations, status, and the rules it informs.

Operating rules, retrieval triggers, and PASS, PARTIAL, STOP:
[../AGENTS.md](../AGENTS.md).

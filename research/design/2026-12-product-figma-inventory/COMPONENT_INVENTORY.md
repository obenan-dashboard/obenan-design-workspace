# Component inventory across the product Figma files

- Date: 2026-12-11
- Run state: `OBSERVED_EVIDENCE / NOT_DESIGN_APPROVAL`
- Run README: [README.md](README.md)
- Generated from: `inventory/*.components.json` (one file per Figma file)
- Common UI status: `PARTIAL`. The private Common UI source was not inspected in this run, so no row is mapped to a code component yet.

## Evidence freshness

- Observed through: `2026-12-11`
- Source revision: `Figma files ExtibQ2Swr89k1Wh13gKM7, uhgpvEa6S1GHJDVdZLIPC5, H3KZZ7qkFhFQLcCxBGtw1j, 377qtnKhMwwDn41NxGz8mA, zXNtlYotBEYKpqCJG1isn1, 0PRWwSXWoOaL2GKFxrx5U6 as read on 2026-12-11`
- Re-verify on or before: `2027-03-11`

Every role below is a proposal for review. Nothing here makes a component canonical, retires one, or
approves a new one. A role becomes a decision only when it is recorded in the decisions log.

## How to read this

- **Key** is the Figma component key. Two entries with the same key are the same component, even when
  the files show different names. The first 8 characters are shown; the per-file JSON holds the full key.
- **Placed** counts instances placed directly in frames, not instances nested inside other components.
- **Library** is where the component is published. `unattributed` means the file uses a remote component
  whose library the connector could not name. `published from X` means the key is local in file X and
  remote elsewhere, which identifies its source.
- **Proposed role** applies a fixed rule to names that collide after lowercasing and ignoring spaces,
  dashes, underscores, and leading dots. The Obenan Design Kit wins, then the V1 HOME, NAV library, then
  any other named library, then unattributed, then local. Ties go to the most placed. A group whose best
  member is unattributed or local, or whose name is a generic frame name, is marked `needs review`.

## Files

| File | Key | Owner entries | Distinct keys | Design Kit | V1 HOME, NAV lib | Other named | Unattributed | Local | Placed instances |
|---|---|---|---|---|---|---|---|---|---|
| [V1 DEV (Reputation, Discoverability etc.)](inventory/v1-dev-reputation.md) | `ExtibQ2Swr89k1Wh13gKM7` | 266 | 170 | 15 | 33 | 0 | 112 | 10 | 24207 |
| [V1 DEV (Indexability)](inventory/v1-dev-indexability.md) | `uhgpvEa6S1GHJDVdZLIPC5` | 103 | 74 | 11 | 9 | 0 | 54 | 0 | 34033 |
| [Brand](inventory/brand.md) | `H3KZZ7qkFhFQLcCxBGtw1j` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| [Obenan emails](inventory/emails.md) | `377qtnKhMwwDn41NxGz8mA` | 53 | 47 | 3 | 0 | 0 | 44 | 0 | 264 |
| [Omnipulse Onboarding Dec 2025](inventory/onboarding-dec-2025.md) | `zXNtlYotBEYKpqCJG1isn1` | 164 | 136 | 12 | 8 | 0 | 96 | 20 | 4395 |
| [Starter user flow](inventory/starter-user-flow.md) | `0PRWwSXWoOaL2GKFxrx5U6` | 146 | 122 | 13 | 21 | 0 | 88 | 0 | 4139 |

## Libraries

The [offline count](../../../scripts/summarize-design-inventory.mjs) matches
keys across files: 55,209 placements initially labelled unattributed less
312 with a local definition leaves 54,897. This does not imply duplication.

| Library | Distinct components | Placed instances |
|---|---|---|
| Obenan Design Kit | 15 | 6789 |
| V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | 33 | 4127 |
| published from Onb | 6 | 514 |
| published from V1 Rep | 4 | 333 |
| unattributed | 178 | 54897 |
| local | 21 | 378 |

## Summary

- Distinct component keys across the files read: 257
- Name groups with more than one key: 31
- Proposed canonical: 14; proposed duplicate: 15; needs review: 35; unique name: 193

## Overlapping names

Ordered by total placed instances. Each group lists every key that shares the normalized name.

| Normalized name | Key | Shown as | Library | Placed by file | Proposed role |
|---|---|---|---|---|---|
| icons/icons | `077d9ae8` | icons/icons | Obenan Design Kit | V1 Rep 716, V1 Idx 47, Emails 52, Onb 125, Starter 28 | proposed canonical |
|  | `768c08a6` | icons/icons | unattributed | V1 Rep 7254, V1 Idx 12136, Emails 10, Onb 582, Starter 1313 | proposed duplicate |
|  | `7329ecb3` | icons/icons | unattributed | V1 Rep 16, V1 Idx 10, Onb 0, Starter 0 | proposed duplicate |
| tag big | `ec3706a7` | tag_big | Obenan Design Kit | V1 Rep 2 | proposed canonical |
|  | `0511496c` | tag_big | unattributed | V1 Rep 1041, V1 Idx 3052, Onb 25, Starter 193 | proposed duplicate |
| icons/brands | `fd076a2e` | icons/brands | Obenan Design Kit | V1 Rep 1199, Onb 0, Starter 54 | proposed canonical |
|  | `402acbf2` | icons/brands | unattributed | V1 Rep 199, V1 Idx 1390, Emails 92, Onb 50, Starter 53 | proposed duplicate |
| elements/dropdown 1line | `ac9daf8f` | elements/dropdown-1line | Obenan Design Kit | V1 Rep 8, V1 Idx 1, Starter 1 | proposed canonical |
|  | `cd73a0a1` | elements/dropdown-1line | unattributed | V1 Rep 427, V1 Idx 2108, Onb 20, Starter 66 | proposed duplicate |
| icons/colors | `3c997c87` | icons/color / icons/colors | Obenan Design Kit | V1 Rep 0, V1 Idx 30, Onb 30, Starter 5 | proposed canonical |
|  | `252a0d9d` | icons/colors | unattributed | V1 Rep 2061, V1 Idx 210, Emails 5, Starter 120 | proposed duplicate |
| ws nav | `a5266ff8` | ws_nav | Obenan Design Kit | V1 Rep 303, V1 Idx 175, Onb 130, Starter 44 | proposed canonical |
|  | `7c905282` | ws_nav | unattributed | V1 Rep 1, Onb 2 | proposed duplicate |
| rowmobile | `758b09c6` | .rowmobile | published from V1 Rep | V1 Rep 174, Starter 19 | proposed canonical |
|  | `71b2443a` | .rowmobile | unattributed | V1 Rep 52, V1 Idx 26 | proposed duplicate |
| tab | `944c9b3a` | .Tab | unattributed | V1 Rep 38, V1 Idx 4, Onb 140, Starter 0 | needs review |
|  | `39539e33` | Tab | unattributed | V1 Rep 0, Emails 0, Onb 0, Starter 0 | needs review |
| controls/checkbox | `56f5a096` | controls/checkbox | Obenan Design Kit | V1 Rep 85, V1 Idx 27, Onb 4 | proposed canonical |
|  | `be3141ed` | controls/checkbox | unattributed | V1 Rep 46, Onb 6 | proposed duplicate |
| locationsettings.row | `7f6f1188` | locationsettings.row | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 156 | proposed canonical |
|  | `6759f1f8` | locationsettings.row | local | V1 Rep 4 | proposed duplicate |
| op header | `6d64d3f5` | op_header | published from Onb | V1 Idx 2, Onb 27, Starter 2 | proposed canonical |
|  | `036b60ec` | Navigation Header / op_header | unattributed | Emails 2, Onb 99, Starter 2 | proposed duplicate |
| input field | `d43d69f5` | input_field | unattributed | V1 Rep 59, Onb 5, Starter 1 | needs review |
|  | `e4a32cde` | input_field | unattributed | V1 Rep 23, Onb 8, Starter 1 | needs review |
| segmentedcontrol | `38e473b5` | SegmentedControl | unattributed | V1 Rep 1, V1 Idx 86, Onb 8, Starter 0 | needs review |
|  | `11dfdfab` | SegmentedControl | unattributed | V1 Rep 0, Onb 0 | needs review |
| discoverability | `cd6a50cd` | Discoverability | published from V1 Rep | V1 Rep 81, Starter 2 | proposed canonical |
|  | `d86ad432` | Discoverability | unattributed | V1 Rep 9, Starter 1 | proposed duplicate |
| buttons/text 56 | `14344126` | buttons/text-56 | unattributed | V1 Rep 49, V1 Idx 8, Onb 20, Starter 7 | needs review |
|  | `3eec860a` | buttons/text-56 | unattributed | Onb 2, Starter 1 | needs review |
| add selection desktop | `59a92596` | Add selection desktop | local | Onb 59 | needs review |
|  | `a9196a6f` | Add selection desktop | local | Onb 26 | needs review |
| analysis header | `d1d727a4` | analysis-header | local | Onb 43 | needs review |
|  | `673426b1` | analysis-header | local | Onb 29 | needs review |
| competitor tile | `4123e188` | competitor_tile | published from Onb | V1 Idx 21, Onb 48 | proposed canonical |
|  | `da9c72cb` | competitor_tile | unattributed | Starter 1 | proposed duplicate |
| footer | `54bf37c3` | Footer | unattributed | Emails 1, Onb 30, Starter 1 | needs review |
|  | `4db735f8` | Footer | unattributed | Emails 2 | needs review |
| stepper | `59e08a9d` | Stepper | local | Onb 27 | needs review |
|  | `60120b45` | Stepper | local | Onb 4 | needs review |
| keywords performance cloud | `5e9fffdf` | Keywords performance cloud | unattributed | V1 Rep 9, Starter 7 | needs review |
|  | `ef64922a` | Keywords performance cloud | unattributed | V1 Rep 8, Starter 1 | needs review |
| products.row | `4861562d` | Products.row | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 6 | proposed canonical |
|  | `c53d657b` | Products.row | local | V1 Rep 18 | proposed duplicate |
| reviews rating breakdown | `d9febbe1` | Reviews Rating Breakdown | unattributed | V1 Rep 11, Starter 1 | needs review |
|  | `863501ce` | Reviews Rating Breakdown | unattributed | V1 Rep 10, Starter 1 | needs review |
| tasks columns mobile | `b6b83458` | Tasks columns mobile | published from V1 Rep | V1 Rep 13, Starter 2 | proposed canonical |
|  | `8cd55d4c` | Tasks columns mobile | unattributed | V1 Rep 4, V1 Idx 2 | proposed duplicate |
| frame 2117130600 | `42a2a9cb` | Frame 2117130600 | published from Onb | V1 Rep 1, Onb 7 | needs review |
|  | `d5e7e37b` | Frame 2117130600 | unattributed | V1 Rep 3, Onb 8 | needs review |
| bottom nav | `11e22911` | Bottom Nav | unattributed | Onb 10 | needs review |
|  | `31e2416f` | Bottom Nav | local | Onb 9 | needs review |
| back | `7028513d` | back | unattributed | V1 Rep 13, V1 Idx 2 | needs review |
|  | `f5d651cc` | Back | unattributed | V1 Rep 0, Emails 0, Onb 0, Starter 0 | needs review |
|  | `e4a750c3` | Back | unattributed | Onb 0 | needs review |
| home indicator | `10669dfa` | Home Indicator | unattributed | V1 Rep 13 | needs review |
|  | `cb1272a7` | Home Indicator | unattributed | Onb 0 | needs review |
| reputation | `621787ef` | Reputation | unattributed | V1 Rep 2, Starter 3 | needs review |
|  | `207ca8d9` | Reputation | local | V1 Rep 3 | needs review |
| divider | `2cc45c15` | Divider | unattributed | Emails 4 | needs review |
|  | `37d5e08b` | Divider | unattributed | V1 Rep 0, Emails 0, Onb 0, Starter 0 | needs review |
| loader | `4b95b9f2` | Loader | unattributed | V1 Idx 2, Onb 2 | needs review |
|  | `64e544a4` | Loader | unattributed | V1 Idx 0, Onb 0 | needs review |

## Same key, different names

| Key | Names | Library | Placed by file |
|---|---|---|---|
| `036b60ec` | Navigation Header / op_header | unattributed | Emails 2, Onb 99, Starter 2 |
| `3c997c87` | icons/color / icons/colors | Obenan Design Kit | V1 Rep 0, V1 Idx 30, Onb 30, Starter 5 |

## Used in more than one file

| Key | Name | Library | Placed by file |
|---|---|---|---|
| `768c08a6` | icons/icons | unattributed | V1 Rep 7254, V1 Idx 12136, Emails 10, Onb 582, Starter 1313 |
| `0511496c` | tag_big | unattributed | V1 Rep 1041, V1 Idx 3052, Onb 25, Starter 193 |
| `7454c35f` | field_description | unattributed | V1 Rep 1132, V1 Idx 2794, Onb 97, Starter 126 |
| `b1e6aec4` | buttons/menu | unattributed | V1 Rep 80, V1 Idx 3506, Onb 28, Starter 54 |
| `cd73a0a1` | elements/dropdown-1line | unattributed | V1 Rep 427, V1 Idx 2108, Onb 20, Starter 66 |
| `74e166a0` | work_hours | unattributed | V1 Rep 14, V1 Idx 2403, Starter 90 |
| `67d2a57d` | logo_small | unattributed | V1 Rep 622, V1 Idx 944, Emails 22, Onb 562, Starter 265 |
| `252a0d9d` | icons/colors | unattributed | V1 Rep 2061, V1 Idx 210, Emails 5, Starter 120 |
| `a11eff63` | tag_grey_small | unattributed | V1 Rep 42, V1 Idx 1848, Starter 12 |
| `402acbf2` | icons/brands | unattributed | V1 Rep 199, V1 Idx 1390, Emails 92, Onb 50, Starter 53 |
| `3242af92` | .row | unattributed | V1 Rep 1595, V1 Idx 10, Onb 12, Starter 148 |
| `25cfe893` | icon | Obenan Design Kit | V1 Rep 200, V1 Idx 74, Emails 36, Onb 688, Starter 636 |
| `fd076a2e` | icons/brands | Obenan Design Kit | V1 Rep 1199, Onb 0, Starter 54 |
| `e6c0ccc8` | btn | Obenan Design Kit | V1 Rep 281, V1 Idx 494, Emails 0, Onb 275, Starter 183 |
| `c91fab9c` | checkbox | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 694, V1 Idx 160, Onb 125, Starter 26 |
| `077d9ae8` | icons/icons | Obenan Design Kit | V1 Rep 716, V1 Idx 47, Emails 52, Onb 125, Starter 28 |
| `a5266ff8` | ws_nav | Obenan Design Kit | V1 Rep 303, V1 Idx 175, Onb 130, Starter 44 |
| `666dff0f` | tag_suggestion | unattributed | V1 Rep 3, V1 Idx 612, Starter 24 |
| `c30b242c` | Filter List/sub-selection | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 512, V1 Idx 0, Onb 0, Starter 31 |
| `565960f2` | tags/color | unattributed | V1 Rep 162, V1 Idx 315, Starter 33 |
| `90f3a370` | Filter List/nested-selection | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 375, V1 Idx 5, Starter 28 |
| `ea53c495` | elements/dropdown-2lines | Obenan Design Kit | V1 Rep 224, V1 Idx 100, Onb 7, Starter 2 |
| `11a0b0cc` | Component 1 | unattributed | V1 Rep 60, V1 Idx 264, Onb 4, Starter 2 |
| `eec608d5` | Cursors / Figma | unattributed | V1 Rep 200, V1 Idx 51, Onb 55, Starter 20 |
| `19f2e9aa` | tag_grey_small_suggestion | unattributed | V1 Rep 2, V1 Idx 308, Starter 2 |
| `54017aee` | Filter-header | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 287, V1 Idx 0, Onb 0, Starter 10 |
| `b802c655` | Toast | unattributed | V1 Rep 131, V1 Idx 86, Onb 13, Starter 12 |
| `6aa1c679` | Chrome Navbar - Mac/Windows | unattributed | V1 Rep 58, Emails 2, Onb 171, Starter 7 |
| `4aeb2c09` | .row/Location Row | unattributed | V1 Rep 156, V1 Idx 69 |
| `98c3a55d` | .row/Campaign_row | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 179, Starter 42 |
| `4f1ffba1` | G-264 | published from Onb | V1 Rep 6, V1 Idx 32, Emails 7, Onb 72, Starter 94 |
| `598c0fe4` | checkbox_item | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 196, V1 Idx 2, Onb 0, Starter 3 |
| `758b09c6` | .rowmobile | published from V1 Rep | V1 Rep 174, Starter 19 |
| `0ee777cd` | fields/field-icon | Obenan Design Kit | V1 Rep 151, Onb 8, Starter 33 |
| `9d089fc6` | G-301 | published from Onb | V1 Rep 18, Emails 2, Onb 72, Starter 100 |
| `944c9b3a` | .Tab | unattributed | V1 Rep 38, V1 Idx 4, Onb 140, Starter 0 |
| `d0a0f25d` | fields/field | unattributed | V1 Rep 151, Onb 20, Starter 9 |
| `411bd018` | elements/paginator-numberic | Obenan Design Kit | V1 Rep 143, V1 Idx 4, Onb 13, Starter 11 |
| `204f7d3d` | Tasks header | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 158, Starter 13 |
| `58eef927` | Toggle | unattributed | V1 Rep 4, V1 Idx 155, Starter 2 |
| `97765189` | check-circle | unattributed | V1 Rep 1, V1 Idx 154, Starter 1 |
| `97511ab4` | input-wrapper | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 126, V1 Idx 0, Onb 0, Starter 7 |
| `f86a6c81` | radio_btn | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 12, V1 Idx 4, Onb 106, Starter 0 |
| `56f5a096` | controls/checkbox | Obenan Design Kit | V1 Rep 85, V1 Idx 27, Onb 4 |
| `e3c25bf6` | .row (posts) | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 96, Starter 12 |
| `19fa0c98` | buttons/icon-36 | Obenan Design Kit | V1 Rep 16, V1 Idx 16, Onb 36, Starter 38 |
| `036b60ec` | Navigation Header | unattributed | Emails 2, Onb 99, Starter 2 |
| `38e473b5` | SegmentedControl | unattributed | V1 Rep 1, V1 Idx 86, Onb 8, Starter 0 |
| `14344126` | buttons/text-56 | unattributed | V1 Rep 49, V1 Idx 8, Onb 20, Starter 7 |
| `cd6a50cd` | Discoverability | published from V1 Rep | V1 Rep 81, Starter 2 |
| `630620b4` | Reviews header | unattributed | V1 Rep 56, Starter 26 |
| `71b2443a` | .rowmobile | unattributed | V1 Rep 52, V1 Idx 26 |
| `1706f2fd` | Filter Panel | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 65, V1 Idx 5, Onb 2, Starter 2 |
| `f3296948` | Bulk Edit Top Modal | unattributed | V1 Idx 70, Starter 1 |
| `de716ee7` | Locations header | unattributed | V1 Rep 31, V1 Idx 8, Onb 28, Starter 3 |
| `4123e188` | competitor_tile | published from Onb | V1 Idx 21, Onb 48 |
| `d43d69f5` | input_field | unattributed | V1 Rep 59, Onb 5, Starter 1 |
| `86f6cdc4` | .row (q&a) | unattributed | V1 Rep 52, Starter 13 |
| `3c997c87` | icons/color | Obenan Design Kit | V1 Rep 0, V1 Idx 30, Onb 30, Starter 5 |
| `7484a3e1` | logo | Obenan Design Kit | V1 Rep 27, V1 Idx 0, Onb 27, Starter 0 |
| `be3141ed` | controls/checkbox | unattributed | V1 Rep 46, Onb 6 |
| `aa6925a4` | Action Row | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 44, Starter 6 |
| `ff69fdae` | Impression Row | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 42, Starter 6 |
| `cc2809f1` | Location info | unattributed | V1 Idx 39, Starter 4 |
| `c7b49418` | Auto reply rules, reviews | published from V1 Rep | V1 Rep 39, Starter 3 |
| `740eb3c0` | Tasks header/Campaigns table header | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 28, Starter 14 |
| `969e72ba` | buttons/text-56-circle | unattributed | V1 Rep 29, Starter 3 |
| `e4a32cde` | input_field | unattributed | V1 Rep 23, Onb 8, Starter 1 |
| `54bf37c3` | Footer | unattributed | Emails 1, Onb 30, Starter 1 |
| `6d64d3f5` | op_header | published from Onb | V1 Idx 2, Onb 27, Starter 2 |
| `447fac0c` | x-close | unattributed | V1 Rep 29, V1 Idx 1 |
| `bd9cde99` | card | unattributed | Emails 3, Onb 24 |
| `133371a4` | Reviews table header | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 24, Starter 2 |
| `7329ecb3` | icons/icons | unattributed | V1 Rep 16, V1 Idx 10, Onb 0, Starter 0 |
| `0df9ef81` | StateLayer | unattributed | V1 Rep 2, V1 Idx 0, Onb 20, Starter 0 |
| `410bc8a5` | Rating Variance | unattributed | V1 Rep 18, Starter 2 |
| `37a39604` | button | unattributed | V1 Rep 11, Onb 8, Starter 1 |
| `0adb630f` | Location selection | unattributed | V1 Rep 17, V1 Idx 2 |
| `a39df658` | Campaigns header | unattributed | V1 Rep 16, Starter 2 |
| `d5e98b69` | Rating distribution over time | unattributed | V1 Rep 11, Starter 7 |
| `c8865f89` | .row (invoices) | unattributed | V1 Rep 9, Starter 9 |
| `5e9fffdf` | Keywords performance cloud | unattributed | V1 Rep 9, Starter 7 |
| `b6b83458` | Tasks columns mobile | published from V1 Rep | V1 Rep 13, Starter 2 |
| `27ef7f56` | graph/table selector | unattributed | V1 Rep 13, Starter 2 |
| `7e8f4f29` | Small-components/Buttons/Primary/Large | unattributed | V1 Rep 13, V1 Idx 2 |
| `7028513d` | back | unattributed | V1 Rep 13, V1 Idx 2 |
| `1622a169` | Tasks columns | unattributed | V1 Rep 12, Starter 1 |
| `5e9c8fc6` | SMB plans | unattributed | V1 Rep 1, Onb 12 |
| `98084ce8` | Channel performance statistics | unattributed | V1 Rep 11, Starter 1 |
| `d9febbe1` | Reviews Rating Breakdown | unattributed | V1 Rep 11, Starter 1 |
| `9f5d086d` | check-box-round-24px 1 | unattributed | V1 Rep 0, Onb 12 |
| `863501ce` | Reviews Rating Breakdown | unattributed | V1 Rep 10, Starter 1 |
| `d5e7e37b` | Frame 2117130600 | unattributed | V1 Rep 3, Onb 8 |
| `d86ad432` | Discoverability | unattributed | V1 Rep 9, Starter 1 |
| `c6509241` | Graph | unattributed | V1 Rep 9, Starter 1 |
| `ac9daf8f` | elements/dropdown-1line | Obenan Design Kit | V1 Rep 8, V1 Idx 1, Starter 1 |
| `ef64922a` | Keywords performance cloud | unattributed | V1 Rep 8, Starter 1 |
| `6c4d8558` | Posts | unattributed | V1 Rep 8, Starter 1 |
| `58f37aff` | Posts table header | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 8, Starter 1 |
| `6ec2de61` | checkbox_item_list | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 5, V1 Idx 2, Onb 0, Starter 2 |
| `a6bd7ac2` | only top reviews | unattributed | V1 Rep 7, Onb 1 |
| `42a2a9cb` | Frame 2117130600 | published from Onb | V1 Rep 1, Onb 7 |
| `64fcf15e` | payment_option | unattributed | V1 Rep 0, Onb 8 |
| `7d8971e0` | Tasks table header | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 3, Starter 4 |
| `eea53fcd` | Q&A table header | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 5, Starter 1 |
| `d844af99` | Questions and Answer header | unattributed | V1 Rep 5, Starter 1 |
| `8cd55d4c` | Tasks columns mobile | unattributed | V1 Rep 4, V1 Idx 2 |
| `10522c49` | tags/editlocation | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 4, Starter 1 |
| `621787ef` | Reputation | unattributed | V1 Rep 2, Starter 3 |
| `f3b80b72` | Frame 2117130602 | unattributed | V1 Rep 1, Onb 4 |
| `4b95b9f2` | Loader | unattributed | V1 Idx 2, Onb 2 |
| `6bfa8917` | Invoices | unattributed | V1 Rep 1, Starter 2 |
| `73e25b90` | Payment Options Wrapper | published from Onb | V1 Rep 1, Onb 2 |
| `7c905282` | ws_nav | unattributed | V1 Rep 1, Onb 2 |
| `3eec860a` | buttons/text-56 | unattributed | Onb 2, Starter 1 |
| `8f01cdfd` | Invoices table header | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 1, Starter 1 |
| `24387dd4` | icons/platforms | Obenan Design Kit | V1 Rep 0, Starter 0 |
| `f5d651cc` | Back | unattributed | V1 Rep 0, Emails 0, Onb 0, Starter 0 |
| `0a478f99` | Nav Btn | unattributed | V1 Rep 0, Emails 0, Onb 0, Starter 0 |
| `b8c01404` | SelectionCursor | unattributed | V1 Rep 0, V1 Idx 0, Onb 0, Starter 0 |
| `4a113768` | Close Tab Btn | unattributed | V1 Rep 0, Emails 0, Onb 0, Starter 0 |
| `37993611` | Favicon | unattributed | V1 Rep 0, Emails 0, Onb 0, Starter 0 |
| `39539e33` | Tab | unattributed | V1 Rep 0, Emails 0, Onb 0, Starter 0 |
| `77787afe` | favicon1 | unattributed | V1 Rep 0, Emails 0, Onb 0, Starter 0 |
| `37d5e08b` | Divider | unattributed | V1 Rep 0, Emails 0, Onb 0, Starter 0 |
| `6165dda3` | Favorite Btn | unattributed | V1 Rep 0, Emails 0, Onb 0, Starter 0 |
| `305b08e1` | Mac Controls | unattributed | V1 Rep 0, Emails 0, Onb 0, Starter 0 |
| `2310c6db` | New Tab Btn | unattributed | V1 Rep 0, Emails 0, Onb 0, Starter 0 |
| `c1be55d8` | Search Tabs Btn | unattributed | V1 Rep 0, Emails 0, Onb 0, Starter 0 |
| `dd2816a9` | Searchbar | unattributed | V1 Rep 0, Emails 0, Onb 0, Starter 0 |
| `8e2ed4c2` | Searchbar Btn | unattributed | V1 Rep 0, Emails 0, Onb 0, Starter 0 |
| `11dfdfab` | SegmentedControl | unattributed | V1 Rep 0, Onb 0 |
| `8baf4522` | Configuration | unattributed | V1 Rep 0, V1 Idx 0, Starter 0 |
| `0778a00e` | DefaultCursor | unattributed | V1 Rep 0, V1 Idx 0, Starter 0 |
| `88fe0b3e` | Interactable | unattributed | V1 Rep 0, V1 Idx 0, Starter 0 |
| `d268b94a` | Knob | unattributed | V1 Rep 0, V1 Idx 0, Starter 0 |
| `84852071` | StateLayerMode/Default | unattributed | V1 Rep 0, V1 Idx 0, Starter 0 |
| `4360ec5d` | Account | unattributed | V1 Rep 0, Emails 0, Onb 0, Starter 0 |
| `da0aead8` | Forward | unattributed | V1 Rep 0, Emails 0, Onb 0, Starter 0 |
| `4c287958` | Reload | unattributed | V1 Rep 0, Emails 0, Onb 0, Starter 0 |
| `261df4a5` | Settings | unattributed | V1 Rep 0, Emails 0, Onb 0, Starter 0 |
| `170a8c20` | .animation | unattributed | V1 Idx 0, Onb 0 |
| `1f1f0980` | .fillHoverInteraction | unattributed | V1 Idx 0, Onb 0 |
| `65daaf77` | .loaderColorAnimation | unattributed | V1 Idx 0, Onb 0 |
| `f3f6ffa3` | .strokeHoverInteraction | unattributed | V1 Idx 0, Onb 0 |
| `9dd58be6` | Background | unattributed | V1 Idx 0, Onb 0 |
| `788eeb77` | Border | unattributed | V1 Idx 0, Onb 0 |
| `64e544a4` | Loader | unattributed | V1 Idx 0, Onb 0 |
| `0de01911` | TooltipBasic | unattributed | V1 Idx 0, Onb 0 |

## Most used (top 40)

| # | Key | Name | Library | Placed | Proposed role |
|---|---|---|---|---|---|
| 1 | `768c08a6` | icons/icons | unattributed | 21295 | proposed duplicate |
| 2 | `0511496c` | tag_big | unattributed | 4311 | proposed duplicate |
| 3 | `7454c35f` | field_description | unattributed | 4149 | unique |
| 4 | `b1e6aec4` | buttons/menu | unattributed | 3668 | unique |
| 5 | `cd73a0a1` | elements/dropdown-1line | unattributed | 2621 | proposed duplicate |
| 6 | `74e166a0` | work_hours | unattributed | 2507 | unique |
| 7 | `67d2a57d` | logo_small | unattributed | 2415 | unique |
| 8 | `252a0d9d` | icons/colors | unattributed | 2396 | proposed duplicate |
| 9 | `a11eff63` | tag_grey_small | unattributed | 1902 | unique |
| 10 | `402acbf2` | icons/brands | unattributed | 1784 | proposed duplicate |
| 11 | `3242af92` | .row | unattributed | 1765 | unique |
| 12 | `25cfe893` | icon | Obenan Design Kit | 1634 | unique |
| 13 | `fd076a2e` | icons/brands | Obenan Design Kit | 1253 | proposed canonical |
| 14 | `e6c0ccc8` | btn | Obenan Design Kit | 1233 | unique |
| 15 | `c91fab9c` | checkbox | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | 1005 | unique |
| 16 | `077d9ae8` | icons/icons | Obenan Design Kit | 968 | proposed canonical |
| 17 | `a5266ff8` | ws_nav | Obenan Design Kit | 652 | proposed canonical |
| 18 | `666dff0f` | tag_suggestion | unattributed | 639 | unique |
| 19 | `51a3d56c` | tags/role | unattributed | 546 | unique |
| 20 | `c30b242c` | Filter List/sub-selection | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | 543 | unique |
| 21 | `565960f2` | tags/color | unattributed | 510 | unique |
| 22 | `90f3a370` | Filter List/nested-selection | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | 408 | unique |
| 23 | `ea53c495` | elements/dropdown-2lines | Obenan Design Kit | 333 | unique |
| 24 | `11a0b0cc` | Component 1 | unattributed | 330 | unique |
| 25 | `eec608d5` | Cursors / Figma | unattributed | 326 | unique |
| 26 | `19f2e9aa` | tag_grey_small_suggestion | unattributed | 312 | unique |
| 27 | `54017aee` | Filter-header | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | 297 | unique |
| 28 | `b802c655` | Toast | unattributed | 242 | unique |
| 29 | `6aa1c679` | Chrome Navbar - Mac/Windows | unattributed | 238 | unique |
| 30 | `cfa84768` | userroles.row | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | 237 | unique |
| 31 | `4aeb2c09` | .row/Location Row | unattributed | 225 | unique |
| 32 | `98c3a55d` | .row/Campaign_row | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | 221 | unique |
| 33 | `4f1ffba1` | G-264 | published from Onb | 211 | unique |
| 34 | `598c0fe4` | checkbox_item | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | 201 | unique |
| 35 | `758b09c6` | .rowmobile | published from V1 Rep | 193 | proposed canonical |
| 36 | `0ee777cd` | fields/field-icon | Obenan Design Kit | 192 | unique |
| 37 | `9d089fc6` | G-301 | published from Onb | 192 | unique |
| 38 | `944c9b3a` | .Tab | unattributed | 182 | needs review |
| 39 | `d0a0f25d` | fields/field | unattributed | 180 | unique |
| 40 | `411bd018` | elements/paginator-numberic | Obenan Design Kit | 171 | unique |

## All components

Sorted by name. Search this table before proposing a new component.

| Name | Key | Type | Library | Placed by file | Proposed role |
|---|---|---|---|---|---|
| Account | `4360ec5d` | component | unattributed | V1 Rep 0, Emails 0, Onb 0, Starter 0 | unique |
| Action Row | `aa6925a4` | component | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 44, Starter 6 | unique |
| Add selection desktop | `59a92596` | set | local | Onb 59 | needs review |
| Add selection desktop | `a9196a6f` | set | local | Onb 26 | needs review |
| Alphanumberic | `37675e51` | set | unattributed | Onb 7 | unique |
| analysis-header | `d1d727a4` | set | local | Onb 43 | needs review |
| analysis-header | `673426b1` | set | local | Onb 29 | needs review |
| .animation | `170a8c20` | set | unattributed | V1 Idx 0, Onb 0 | unique |
| Auto reply rules, reviews | `c7b49418` | set | published from V1 Rep | V1 Rep 39, Starter 3 | unique |
| Auto task table header | `4441bf43` | component | unattributed | V1 Rep 8 | unique |
| Auto task table header mobile | `e23d8200` | component | unattributed | V1 Rep 1 | unique |
| back | `7028513d` | component | unattributed | V1 Rep 13, V1 Idx 2 | needs review |
| Back | `f5d651cc` | component | unattributed | V1 Rep 0, Emails 0, Onb 0, Starter 0 | needs review |
| Back | `e4a750c3` | set | unattributed | Onb 0 | needs review |
| Background | `9dd58be6` | set | unattributed | V1 Idx 0, Onb 0 | unique |
| Badge | `641720e4` | set | unattributed | Emails 4 | unique |
| Base Button | `7ea1d58b` | set | unattributed | Emails 0 | unique |
| Border | `788eeb77` | set | unattributed | V1 Idx 0, Onb 0 | unique |
| Bottom Nav | `11e22911` | component | unattributed | Onb 10 | needs review |
| Bottom Nav | `31e2416f` | component | local | Onb 9 | needs review |
| Brands / facebook | `7fac0a5a` | component | unattributed | Emails 0 | unique |
| Brands / instagram | `927bd5e3` | component | unattributed | Emails 0 | unique |
| Brands / linkedin | `914d4fdb` | component | unattributed | Emails 0 | unique |
| Brands / tumblr | `dbe52bad` | component | unattributed | Emails 0 | unique |
| Brands / twitter | `60cf64de` | component | unattributed | Emails 0 | unique |
| btn | `e6c0ccc8` | set | Obenan Design Kit | V1 Rep 281, V1 Idx 494, Emails 0, Onb 275, Starter 183 | unique |
| Bulk Edit Top Modal | `f3296948` | set | unattributed | V1 Idx 70, Starter 1 | unique |
| button | `37a39604` | set | unattributed | V1 Rep 11, Onb 8, Starter 1 | unique |
| button background | `cede816e` | set | unattributed | Onb 0 | unique |
| Button Icon | `41051e51` | set | unattributed | Emails 0 | unique |
| Buttons | `5df8bb17` | set | unattributed | Emails 2 | unique |
| buttons/icon-36 | `19fa0c98` | set | Obenan Design Kit | V1 Rep 16, V1 Idx 16, Onb 36, Starter 38 | unique |
| buttons/menu | `b1e6aec4` | set | unattributed | V1 Rep 80, V1 Idx 3506, Onb 28, Starter 54 | unique |
| buttons/text-56 | `14344126` | set | unattributed | V1 Rep 49, V1 Idx 8, Onb 20, Starter 7 | needs review |
| buttons/text-56 | `3eec860a` | set | unattributed | Onb 2, Starter 1 | needs review |
| buttons/text-56-circle | `969e72ba` | set | unattributed | V1 Rep 29, Starter 3 | unique |
| Campaigns header | `a39df658` | component | unattributed | V1 Rep 16, Starter 2 | unique |
| card | `bd9cde99` | set | unattributed | Emails 3, Onb 24 | unique |
| .card_1 | `6ebe4221` | set | local | Onb 25 | unique |
| Channel performance statistics | `98084ce8` | component | unattributed | V1 Rep 11, Starter 1 | unique |
| check-box-round-24px 1 | `9f5d086d` | component | unattributed | V1 Rep 0, Onb 12 | unique |
| check-circle | `97765189` | component | unattributed | V1 Rep 1, V1 Idx 154, Starter 1 | unique |
| checkbox | `c91fab9c` | set | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 694, V1 Idx 160, Onb 125, Starter 26 | unique |
| checkbox_item | `598c0fe4` | set | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 196, V1 Idx 2, Onb 0, Starter 3 | unique |
| checkbox_item_list | `6ec2de61` | component | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 5, V1 Idx 2, Onb 0, Starter 2 | unique |
| Checkbox/Variant2 | `ac6b2725` | component | unattributed | V1 Rep 10 | unique |
| Chrome Navbar - Mac/Windows | `6aa1c679` | set | unattributed | V1 Rep 58, Emails 2, Onb 171, Starter 7 | unique |
| Close Tab Btn | `4a113768` | set | unattributed | V1 Rep 0, Emails 0, Onb 0, Starter 0 | unique |
| competitor_tile | `4123e188` | set | published from Onb | V1 Idx 21, Onb 48 | proposed canonical |
| competitor_tile | `da9c72cb` | component | unattributed | Starter 1 | proposed duplicate |
| Component 1 | `11a0b0cc` | set | unattributed | V1 Rep 60, V1 Idx 264, Onb 4, Starter 2 | unique |
| Confetti 1 | `09dbb681` | set | unattributed | Onb 8 | unique |
| Configuration | `8baf4522` | set | unattributed | V1 Rep 0, V1 Idx 0, Starter 0 | unique |
| controls/checkbox | `56f5a096` | set | Obenan Design Kit | V1 Rep 85, V1 Idx 27, Onb 4 | proposed canonical |
| controls/checkbox | `be3141ed` | set | unattributed | V1 Rep 46, Onb 6 | proposed duplicate |
| controls/radio_box | `543db9be` | set | unattributed | V1 Rep 28 | unique |
| Cursors / Figma | `eec608d5` | set | unattributed | V1 Rep 200, V1 Idx 51, Onb 55, Starter 20 | unique |
| Cursors / Pointer | `e8c39bdc` | set | unattributed | Onb 16 | unique |
| Customer Logos | `e988ddf8` | set | unattributed | Onb 23 | unique |
| Decor line | `45198651` | set | unattributed | Onb 0 | unique |
| DefaultCursor | `0778a00e` | set | unattributed | V1 Rep 0, V1 Idx 0, Starter 0 | unique |
| Desktop Score page template | `bddf6ac9` | set | local | Onb 26 | unique |
| Discoverability | `cd6a50cd` | component | published from V1 Rep | V1 Rep 81, Starter 2 | proposed canonical |
| Discoverability | `d86ad432` | component | unattributed | V1 Rep 9, Starter 1 | proposed duplicate |
| Divider | `2cc45c15` | component | unattributed | Emails 4 | needs review |
| Divider | `37d5e08b` | component | unattributed | V1 Rep 0, Emails 0, Onb 0, Starter 0 | needs review |
| elements/dropdown-1line | `cd73a0a1` | set | unattributed | V1 Rep 427, V1 Idx 2108, Onb 20, Starter 66 | proposed duplicate |
| elements/dropdown-1line | `ac9daf8f` | set | Obenan Design Kit | V1 Rep 8, V1 Idx 1, Starter 1 | proposed canonical |
| elements/dropdown-2lines | `ea53c495` | set | Obenan Design Kit | V1 Rep 224, V1 Idx 100, Onb 7, Starter 2 | unique |
| elements/paginator-numberic | `411bd018` | set | Obenan Design Kit | V1 Rep 143, V1 Idx 4, Onb 13, Starter 11 | unique |
| elements/stars | `4153377e` | set | unattributed | V1 Rep 69 | unique |
| Enterprise plan | `7c0282f7` | component | unattributed | Onb 2 | unique |
| faq | `bef0e362` | set | unattributed | Onb 12 | unique |
| faq expanded | `ba04d5cf` | component | unattributed | Onb 1 | unique |
| faq mobile | `b4d3f792` | component | unattributed | Onb 5 | unique |
| Favicon | `37993611` | component | unattributed | V1 Rep 0, Emails 0, Onb 0, Starter 0 | unique |
| favicon1 | `77787afe` | component | unattributed | V1 Rep 0, Emails 0, Onb 0, Starter 0 | unique |
| Favorite Btn | `6165dda3` | set | unattributed | V1 Rep 0, Emails 0, Onb 0, Starter 0 | unique |
| Features | `deb1e203` | set | unattributed | Onb 16 | unique |
| Features/AI Application | `e431a289` | component | unattributed | Onb 0 | unique |
| field_description | `7454c35f` | component | unattributed | V1 Rep 1132, V1 Idx 2794, Onb 97, Starter 126 | unique |
| fields/field | `d0a0f25d` | set | unattributed | V1 Rep 151, Onb 20, Starter 9 | unique |
| fields/field-gray | `8f37a7cd` | set | unattributed | Starter 4 | unique |
| fields/field-gray-icon | `2c6dff4b` | set | unattributed | Starter 6 | unique |
| fields/field-icon | `0ee777cd` | set | Obenan Design Kit | V1 Rep 151, Onb 8, Starter 33 | unique |
| File and Folder / clipboard | `5f5f71ed` | component | unattributed | Emails 2 | unique |
| .fillHoverInteraction | `1f1f0980` | set | unattributed | V1 Idx 0, Onb 0 | unique |
| filter_checkbox | `bbf66369` | component | unattributed | V1 Rep 83 | unique |
| Filter-header | `54017aee` | component | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 287, V1 Idx 0, Onb 0, Starter 10 | unique |
| Filter List/nested-selection | `90f3a370` | set | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 375, V1 Idx 5, Starter 28 | unique |
| Filter List/sub-selection | `c30b242c` | set | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 512, V1 Idx 0, Onb 0, Starter 31 | unique |
| Filter Panel | `1706f2fd` | set | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 65, V1 Idx 5, Onb 2, Starter 2 | unique |
| Footer | `54bf37c3` | set | unattributed | Emails 1, Onb 30, Starter 1 | needs review |
| Footer | `4db735f8` | component | unattributed | Emails 2 | needs review |
| Footer Mobile | `df725784` | component | local | Onb 9 | unique |
| Forward | `da0aead8` | component | unattributed | V1 Rep 0, Emails 0, Onb 0, Starter 0 | unique |
| Frame 2117129780 | `c5724d87` | component | local | V1 Rep 17 | unique |
| Frame 2117130600 | `d5e7e37b` | component | unattributed | V1 Rep 3, Onb 8 | needs review |
| Frame 2117130600 | `42a2a9cb` | component | published from Onb | V1 Rep 1, Onb 7 | needs review |
| Frame 2117130602 | `f3b80b72` | component | unattributed | V1 Rep 1, Onb 4 | unique |
| Frame 2117130665 | `fc555cd3` | component | local | Onb 19 | unique |
| G-232 | `af49226a` | component | local | Onb 0 | unique |
| G-264 | `4f1ffba1` | component | published from Onb | V1 Rep 6, V1 Idx 32, Emails 7, Onb 72, Starter 94 | unique |
| G-301 | `9d089fc6` | component | published from Onb | V1 Rep 18, Emails 2, Onb 72, Starter 100 | unique |
| General / Text | `1b9d916d` | component | unattributed | Onb 0 | unique |
| Global | `a3a42f2c` | set | unattributed | Onb 0 | unique |
| Google | `8c9a8f62` | set | unattributed | Emails 2 | unique |
| Graph | `c6509241` | set | unattributed | V1 Rep 9, Starter 1 | unique |
| graph/table selector | `27ef7f56` | component | unattributed | V1 Rep 13, Starter 2 | unique |
| Groups header | `5e3e2709` | component | unattributed | V1 Rep 10 | unique |
| Home Indicator | `10669dfa` | set | unattributed | V1 Rep 13 | needs review |
| Home Indicator | `cb1272a7` | component | unattributed | Onb 0 | needs review |
| icon | `25cfe893` | set | Obenan Design Kit | V1 Rep 200, V1 Idx 74, Emails 36, Onb 688, Starter 636 | unique |
| Icons | `4f0be72f` | set | unattributed | Onb 0 | unique |
| icons/brands | `402acbf2` | set | unattributed | V1 Rep 199, V1 Idx 1390, Emails 92, Onb 50, Starter 53 | proposed duplicate |
| icons/brands | `fd076a2e` | set | Obenan Design Kit | V1 Rep 1199, Onb 0, Starter 54 | proposed canonical |
| icons/color | `3c997c87` | set | Obenan Design Kit | V1 Rep 0, V1 Idx 30, Onb 30, Starter 5 | proposed canonical |
| icons/colors | `252a0d9d` | set | unattributed | V1 Rep 2061, V1 Idx 210, Emails 5, Starter 120 | proposed duplicate |
| icons/icons | `768c08a6` | set | unattributed | V1 Rep 7254, V1 Idx 12136, Emails 10, Onb 582, Starter 1313 | proposed duplicate |
| icons/icons | `077d9ae8` | set | Obenan Design Kit | V1 Rep 716, V1 Idx 47, Emails 52, Onb 125, Starter 28 | proposed canonical |
| icons/icons | `7329ecb3` | set | unattributed | V1 Rep 16, V1 Idx 10, Onb 0, Starter 0 | proposed duplicate |
| icons/platforms | `24387dd4` | set | Obenan Design Kit | V1 Rep 0, Starter 0 | unique |
| Impression Row | `ff69fdae` | component | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 42, Starter 6 | unique |
| Input | `c785dc60` | set | unattributed | Onb 51 | unique |
| input_field | `d43d69f5` | component | unattributed | V1 Rep 59, Onb 5, Starter 1 | needs review |
| input_field | `e4a32cde` | component | unattributed | V1 Rep 23, Onb 8, Starter 1 | needs review |
| input-wrapper | `97511ab4` | component | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 126, V1 Idx 0, Onb 0, Starter 7 | unique |
| Inside | `8518c826` | set | unattributed | Onb 0 | unique |
| Inside (12) | `83a47e2b` | set | unattributed | Onb 0 | unique |
| Inside (full - flat) | `b706dc76` | set | unattributed | Onb 0 | unique |
| Inside (full) | `f337f134` | set | unattributed | Onb 0 | unique |
| Interactable | `88fe0b3e` | set | unattributed | V1 Rep 0, V1 Idx 0, Starter 0 | unique |
| Invoices | `6bfa8917` | component | unattributed | V1 Rep 1, Starter 2 | unique |
| Invoices table header | `8f01cdfd` | component | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 1, Starter 1 | unique |
| Keys | `11803232` | set | unattributed | Onb 0 | unique |
| Keywords performance cloud | `5e9fffdf` | component | unattributed | V1 Rep 9, Starter 7 | needs review |
| Keywords performance cloud | `ef64922a` | component | unattributed | V1 Rep 8, Starter 1 | needs review |
| Knob | `d268b94a` | set | unattributed | V1 Rep 0, V1 Idx 0, Starter 0 | unique |
| Loader | `4b95b9f2` | component | unattributed | V1 Idx 2, Onb 2 | needs review |
| Loader | `64e544a4` | component | unattributed | V1 Idx 0, Onb 0 | needs review |
| .loaderColorAnimation | `65daaf77` | set | unattributed | V1 Idx 0, Onb 0 | unique |
| Location and Map / location | `40751007` | component | unattributed | Emails 2 | unique |
| Location Cell | `3a7d9beb` | set | unattributed | Onb 4 | unique |
| Location info | `cc2809f1` | set | unattributed | V1 Idx 39, Starter 4 | unique |
| Location selection | `0adb630f` | set | unattributed | V1 Rep 17, V1 Idx 2 | unique |
| Location Setting header | `b4d1d523` | component | unattributed | V1 Rep 28 | unique |
| Location Settings Header Row | `c848d4e6` | component | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 13 | unique |
| Locations header | `de716ee7` | component | unattributed | V1 Rep 31, V1 Idx 8, Onb 28, Starter 3 | unique |
| locationsettings.row | `7f6f1188` | component | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 156 | proposed canonical |
| locationsettings.row | `6759f1f8` | component | local | V1 Rep 4 | proposed duplicate |
| logo | `7484a3e1` | component | Obenan Design Kit | V1 Rep 27, V1 Idx 0, Onb 27, Starter 0 | unique |
| Logo-Cropped | `d651d404` | set | unattributed | Emails 2 | unique |
| logo_small | `67d2a57d` | component | unattributed | V1 Rep 622, V1 Idx 944, Emails 22, Onb 562, Starter 265 | unique |
| Mac Controls | `305b08e1` | set | unattributed | V1 Rep 0, Emails 0, Onb 0, Starter 0 | unique |
| Mobile buttons | `f895188c` | component | local | Onb 0 | unique |
| Mobile Score screen template | `2b9bc0d1` | set | local | Onb 25 | unique |
| Nav Btn | `0a478f99` | set | unattributed | V1 Rep 0, Emails 0, Onb 0, Starter 0 | unique |
| Navigation | `a2c7d9cc` | set | unattributed | Onb 2 | unique |
| Navigation Header | `036b60ec` | set | unattributed | Emails 2, Onb 99, Starter 2 | proposed duplicate |
| New Tab Btn | `2310c6db` | set | unattributed | V1 Rep 0, Emails 0, Onb 0, Starter 0 | unique |
| only top reviews | `a6bd7ac2` | component | unattributed | V1 Rep 7, Onb 1 | unique |
| op_header | `6d64d3f5` | component | published from Onb | V1 Idx 2, Onb 27, Starter 2 | proposed canonical |
| Pagination Mobile | `5a3bd495` | component | unattributed | V1 Rep 3 | unique |
| payment_option | `64fcf15e` | component | unattributed | V1 Rep 0, Onb 8 | unique |
| Payment Options Wrapper | `73e25b90` | component | published from Onb | V1 Rep 1, Onb 2 | unique |
| Posts | `6c4d8558` | set | unattributed | V1 Rep 8, Starter 1 | unique |
| Posts table header | `58f37aff` | component | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 8, Starter 1 | unique |
| Private Review table header | `31be0f0e` | component | unattributed | V1 Rep 1 | unique |
| Private Reviews row | `a66e8e76` | component | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 15 | unique |
| Products Header Row | `821d4638` | component | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 4 | unique |
| Products.row | `c53d657b` | component | local | V1 Rep 18 | proposed duplicate |
| Products.row | `4861562d` | component | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 6 | proposed canonical |
| Q&A table header | `eea53fcd` | component | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 5, Starter 1 | unique |
| Questions and Answer header | `d844af99` | component | unattributed | V1 Rep 5, Starter 1 | unique |
| radio_btn | `f86a6c81` | set | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 12, V1 Idx 4, Onb 106, Starter 0 | unique |
| Rating distribution over time | `d5e98b69` | set | unattributed | V1 Rep 11, Starter 7 | unique |
| Rating Variance | `410bc8a5` | set | unattributed | V1 Rep 18, Starter 2 | unique |
| Reload | `4c287958` | component | unattributed | V1 Rep 0, Emails 0, Onb 0, Starter 0 | unique |
| Reputation | `621787ef` | component | unattributed | V1 Rep 2, Starter 3 | needs review |
| Reputation | `207ca8d9` | component | local | V1 Rep 3 | needs review |
| Review Sources | `259de4c9` | set | local | V1 Rep 3 | unique |
| Reviews and Average Ratings Graph | `c9c18de6` | component | unattributed | V1 Rep 1 | unique |
| Reviews header | `630620b4` | component | unattributed | V1 Rep 56, Starter 26 | unique |
| Reviews Modal | `9d960ec6` | component | unattributed | V1 Rep 1 | unique |
| Reviews Rating Breakdown | `d9febbe1` | component | unattributed | V1 Rep 11, Starter 1 | needs review |
| Reviews Rating Breakdown | `863501ce` | component | unattributed | V1 Rep 10, Starter 1 | needs review |
| Reviews table header | `133371a4` | set | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 24, Starter 2 | unique |
| reviews template table header | `6cfef70b` | component | unattributed | V1 Rep 3 | unique |
| Roles header | `d85538be` | component | unattributed | V1 Rep 9 | unique |
| roles Header Row | `d52d01c1` | component | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 9 | unique |
| roles.row | `adc8f667` | component | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 90 | unique |
| .row | `3242af92` | set | unattributed | V1 Rep 1595, V1 Idx 10, Onb 12, Starter 148 | unique |
| .row (invoices) | `c8865f89` | component | unattributed | V1 Rep 9, Starter 9 | unique |
| .row (posts) | `e3c25bf6` | component | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 96, Starter 12 | unique |
| .row (q&a) | `86f6cdc4` | component | unattributed | V1 Rep 52, Starter 13 | unique |
| .row mobile | `3cd0d5d5` | component | unattributed | V1 Rep 20 | unique |
| .row/Campaign_row | `98c3a55d` | component | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 179, Starter 42 | unique |
| .row/Location Row | `4aeb2c09` | component | unattributed | V1 Rep 156, V1 Idx 69 | unique |
| .rowmobile | `758b09c6` | component | published from V1 Rep | V1 Rep 174, Starter 19 | proposed canonical |
| .rowmobile | `71b2443a` | component | unattributed | V1 Rep 52, V1 Idx 26 | proposed duplicate |
| Search commands | `b995090a` | component | unattributed | Onb 0 | unique |
| Search Tabs Btn | `c1be55d8` | set | unattributed | V1 Rep 0, Emails 0, Onb 0, Starter 0 | unique |
| Searchbar | `dd2816a9` | set | unattributed | V1 Rep 0, Emails 0, Onb 0, Starter 0 | unique |
| Searchbar Btn | `8e2ed4c2` | set | unattributed | V1 Rep 0, Emails 0, Onb 0, Starter 0 | unique |
| SegmentedControl | `38e473b5` | set | unattributed | V1 Rep 1, V1 Idx 86, Onb 8, Starter 0 | needs review |
| SegmentedControl | `11dfdfab` | component | unattributed | V1 Rep 0, Onb 0 | needs review |
| SelectionCursor | `b8c01404` | set | unattributed | V1 Rep 0, V1 Idx 0, Onb 0, Starter 0 | unique |
| Settings | `261df4a5` | component | unattributed | V1 Rep 0, Emails 0, Onb 0, Starter 0 | unique |
| Sgmented control with title | `4e7990c1` | set | unattributed | V1 Idx 73 | unique |
| Shadow | `dada322f` | set | unattributed | Onb 0 | unique |
| Small-components/Buttons/Primary/Large | `7e8f4f29` | component | unattributed | V1 Rep 13, V1 Idx 2 | unique |
| SMB plans | `5e9c8fc6` | component | unattributed | V1 Rep 1, Onb 12 | unique |
| Solid / star | `4d0f0af5` | component | unattributed | Emails 10 | unique |
| StateLayer | `0df9ef81` | set | unattributed | V1 Rep 2, V1 Idx 0, Onb 20, Starter 0 | unique |
| StateLayerMode/Default | `84852071` | set | unattributed | V1 Rep 0, V1 Idx 0, Starter 0 | unique |
| Status Bar | `37c42410` | component | local | Onb 28 | unique |
| Stepper | `59e08a9d` | set | local | Onb 27 | needs review |
| Stepper | `60120b45` | set | local | Onb 4 | needs review |
| .strokeHoverInteraction | `f3f6ffa3` | set | unattributed | V1 Idx 0, Onb 0 | unique |
| Suggestions | `f6f6859c` | set | unattributed | Onb 0 | unique |
| .Tab | `944c9b3a` | set | unattributed | V1 Rep 38, V1 Idx 4, Onb 140, Starter 0 | needs review |
| Tab | `39539e33` | set | unattributed | V1 Rep 0, Emails 0, Onb 0, Starter 0 | needs review |
| tag_big | `0511496c` | set | unattributed | V1 Rep 1041, V1 Idx 3052, Onb 25, Starter 193 | proposed duplicate |
| tag_big | `ec3706a7` | set | Obenan Design Kit | V1 Rep 2 | proposed canonical |
| tag_grey_small | `a11eff63` | set | unattributed | V1 Rep 42, V1 Idx 1848, Starter 12 | unique |
| tag_grey_small_suggestion | `19f2e9aa` | set | unattributed | V1 Rep 2, V1 Idx 308, Starter 2 | unique |
| tag_suggestion | `666dff0f` | set | unattributed | V1 Rep 3, V1 Idx 612, Starter 24 | unique |
| tags/color | `565960f2` | set | unattributed | V1 Rep 162, V1 Idx 315, Starter 33 | unique |
| tags/editlocation | `10522c49` | component | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 4, Starter 1 | unique |
| tags/role | `51a3d56c` | set | unattributed | V1 Rep 546 | unique |
| Tasks columns | `1622a169` | component | unattributed | V1 Rep 12, Starter 1 | unique |
| Tasks columns mobile | `b6b83458` | component | published from V1 Rep | V1 Rep 13, Starter 2 | proposed canonical |
| Tasks columns mobile | `8cd55d4c` | component | unattributed | V1 Rep 4, V1 Idx 2 | proposed duplicate |
| Tasks header | `204f7d3d` | set | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 158, Starter 13 | unique |
| Tasks header/Campaigns table header | `740eb3c0` | component | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 28, Starter 14 | unique |
| Tasks table header | `7d8971e0` | set | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 3, Starter 4 | unique |
| Templates | `e72068c9` | component | local | V1 Rep 4 | unique |
| Templates header | `e86beda6` | component | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 4 | unique |
| templates row | `90e382b9` | component | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 45 | unique |
| Testimonials | `85988c02` | set | unattributed | Onb 19 | unique |
| Toast | `b802c655` | set | unattributed | V1 Rep 131, V1 Idx 86, Onb 13, Starter 12 | unique |
| Toggle | `58eef927` | set | unattributed | V1 Rep 4, V1 Idx 155, Starter 2 | unique |
| Tooltip | `a9286398` | set | unattributed | V1 Rep 19 | unique |
| TooltipBasic | `0de01911` | component | unattributed | V1 Idx 0, Onb 0 | unique |
| Top Edit Modal | `08b8f158` | set | unattributed | V1 Idx 82 | unique |
| Transparent bg | `08db275d` | set | unattributed | Onb 0 | unique |
| Ubereats | `6bb30890` | component | unattributed | V1 Rep 2 | unique |
| User header | `915872c8` | set | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 26 | unique |
| User Interface / Internet | `7267eb24` | component | unattributed | Emails 0 | unique |
| User/roles Header Row | `c5aff119` | component | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 35 | unique |
| userroles.row | `cfa84768` | component | V1 - HOME, NAV, ACCOUNTS, SETTINGS, GENERATE REPORT | V1 Rep 237 | unique |
| work_hours | `74e166a0` | component | unattributed | V1 Rep 14, V1 Idx 2403, Starter 90 | unique |
| Wrap | `22e578e1` | set | unattributed | Onb 0 | unique |
| Wrap (32) | `0c52a1b0` | set | unattributed | Onb 0 | unique |
| ws_nav | `a5266ff8` | set | Obenan Design Kit | V1 Rep 303, V1 Idx 175, Onb 130, Starter 44 | proposed canonical |
| ws_nav | `7c905282` | component | unattributed | V1 Rep 1, Onb 2 | proposed duplicate |
| x-close | `447fac0c` | component | unattributed | V1 Rep 29, V1 Idx 1 | unique |

## Where updates belong

Regenerate this file from the per-file JSON after a new Figma read. Record a decision about a role in
[DECISIONS_LOG.md](../../../DECISIONS_LOG.md), then cite it here; do not edit roles by hand.

# Emotion AI · Dev Mode

**Start with the task.** To assess the proposed location comparison, use the [PM review and offline HTML](../README.md). To implement the original visual treatment, inspect the source below. **The two are not the same screen.**

[Desktop in Figma](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57580&m=dev) · [Phone in Figma](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58767&m=dev) · [Icon catalogue](icons.md) · [Component finder](components.md) · [Inventory](inventory.json) · [Visual audit](audit.md)

| Original V1 table · [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57652&m=dev) | New comparison · [Review](../comparison-1440.png) |
| --- | --- |
| [![Original Rating Variance table](../rating.png)](../rating.png) | [![Your locations, showing two ratings and signed change](../comparison-1440.png)](../comparison-1440.png) |
| Average, previous average, percentage variance and overall rating. Use the row spacing and change indicators. | Same dates last year, selected rating and **difference in stars**, not percent. The dates, ±0.15 threshold and handling of locations with no current reviews are product decisions. |

**Not found in these Figma frames:** a matching “Your locations” comparison with “Last year” and “Selected period” labels. There is also no reason to infer an approved flow from the old “By month” mini-lines. Keep the [comparison rules](../../../../knowledge/product/EMOTION_AI_VISUAL_REFERENCE.md) separate until the revision has its own reviewed Figma nodes. This reference does not change the Figma file, dashboard or Common UI package.

## Choose a widget by what it says on screen

The layer name can be wrong. For example **57653** and **57661** are both called “Keywords performance cloud”, but only the latter is the three-colour chart. The table shows layout pixels first and actual export pixels second. Do not size components from the shadows in a PNG.

| Widget · Dev Mode | Figma layer | Layout → [export](../README.md) | Detail to preserve |
| --- | --- | --- | --- |
| [Reviews and average rating](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57649&m=dev) | Graph | 1280x486 → [1297x496](../figma-trend.png) | 28 px radius, 360 px white plot and 40 px legend. Use separate units for counts and stars. |
| [Rating variance](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57652&m=dev) | Rating Variance | 1280x510 → [1288x510](../rating.png) | 30 px wrapper, white table, change pill and refresh. Selector sits outside. |
| [Online reputation](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57653&m=dev) | Keywords performance cloud | 1280x418 → [1280x426](../figma-reputation.png) | Five-colour scale; the 426 px child exceeds its 418 px parent. Check clipping. |
| [Platform overview](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57654&m=dev) | Channel performance statistics | 1280x276 → [1288x286](../figma-platform.png) | Sort control, two source rows, 20 px brand slots. |
| [Rating distribution over time](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57657&m=dev) | Rating distribution over time | 1280x510 → [1288x510](../figma-distribution.png) | Month headers and paging controls. Keep the location in view. |
| [Reviews rating breakdown](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57658&m=dev) | Reviews Rating Breakdown | 1280x510 → [1288x510](../figma-ratings.png) | 1–5 star columns for reviews. |
| [Replies rating breakdown](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57659&m=dev) | Reviews Rating Breakdown | 1280x510 → [1288x510](../figma-replies.png) | Same layer name, different title and reply data. |
| [Review velocity](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57660&m=dev) | Rating Variance | 1280x510 → [1288x510](../figma-velocity.png) | Despite the layer name, these are counts and velocity. |
| [Keywords Performance Cloud](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57661&m=dev) | Keywords performance cloud | 1280x448 → [1288x458](../keywords.png) | Three sentiments, pill ends, inner lighting and legend. |
| [Latest impression](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57662&m=dev) | Latest Impressions | 1280x1004 → [1280x1004](../figma-impressions.png) | Two columns of dated location cards; 12 px header-to-section gap. |
| [AI driven action planning](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57679&m=dev) | AI Driven Action Planning | 1280x1212 → [1280x1212](../figma-actions.png) | Numbered actions grouped by location; 8 px gap. |

## Shell and controls

- Desktop: [full PNG](../figma-desktop.png) · [navigation](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57610&m=dev) 1728 × 72, [title](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57613&m=dev) 56/66 Light, [location tray](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57614&m=dev) 1575 × 80 with 16 × 32 padding and 48 px chips. Exclude the 54 px browser strip. [Filters](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57616&m=dev) start at x=40, width 256. The trend starts at (335, 314); consecutive report sections are 50 px apart. The [rating](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57651&m=dev) and [distribution](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57656&m=dev) graph/table switches occupy 36 px plus an 8 px gap.
- Phone: [full PNG](../figma-phone.png) · [navigation](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-59250&m=dev) 375 × 40, [title](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58789&m=dev) 32/38 Light, [filter row](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58791&m=dev) 343 × 24. Exclude the 44 px status strip. Content starts at x=16. The [chip rail](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58795&m=dev) is 1368 × 72 and the [trend](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58800&m=dev) is 1280 × 480 inside a 375 px frame. Use a scope summary and fit the chart; do not extend the whole page.
- Phone variance: [selector](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22212-208827&m=dev) 343 × 36, inner control 264 × 36 with 8 px corners. [Rating Variance](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22212-208828&m=dev) 343 × 440 · [363 × 450 PNG](../figma-phone-variance.png). Its [parent](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22212-208826&m=dev) is labelled “Keywords performance cloud”. Use the child. Builder Sans 12 semibold at 140% belongs to the selector; it is not the page font.

## All 23 frames

Open the [original page](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=14485-76033&m=dev) with your Figma access. **Placed** excludes instances nested in other instances. **Shown** counts nested instances too, omitting hidden or zero-opacity branches. This does not test clipping, scroll position or occlusion. **Hidden** is the remaining instance count. A frame can be a screenshot with zero components.

| View | Dev Mode | Size | Placed | Shown | Hidden |
| --- | --- | --- | ---: | ---: | ---: |
| Desktop / graph selection | [22098:57272](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57272&m=dev) | 1728x7355 | 49 | 227 | 12 |
| Desktop / alternate reputation | [22098:57415](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57415&m=dev) | 1728x7355 | 40 | 209 | 12 |
| Desktop / table selection | [22098:57580](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57580&m=dev) | 1728x7425 | 46 | 268 | 12 |
| Desktop / reviews modal | [22098:57696](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57696&m=dev) | 1728x1024 | 47 | 295 | 12 |
| Desktop / add locations (enabled path) | [22098:57814](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57814&m=dev) | 1728x1332 | 8 | 8 | 0 |
| Desktop / add locations (request path) | [22098:57879](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57879&m=dev) | 1728x1332 | 8 | 8 | 0 |
| Desktop / request confirmation | [22098:57944](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57944&m=dev) | 1728x1332 | 9 | 13 | 0 |
| Desktop / selected locations | [22098:58010](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58010&m=dev) | 1728x1332 | 19 | 31 | 0 |
| Phone / selected locations | [22098:58086](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58086&m=dev) | 375x1029 | 13 | 24 | 0 |
| Phone / add locations (enabled path) | [22098:58170](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58170&m=dev) | 375x1029 | 3 | 3 | 0 |
| Phone / add locations (request path) | [22098:58237](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58237&m=dev) | 375x1029 | 3 | 3 | 0 |
| Phone / request confirmation | [22098:58312](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58312&m=dev) | 375x1029 | 4 | 8 | 0 |
| Desktop / choose locations | [22098:58388](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58388&m=dev) | 1728x1535 | 34 | 104 | 2 |
| Desktop / choose groups | [22098:58516](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58516&m=dev) | 1728x1535 | 33 | 121 | 2 |
| Google account screenshot, no components | [22098:58644](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58644&m=dev) | 1707x873 | 0 | 0 | 0 |
| Desktop / choose business profile | [22098:58646](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58646&m=dev) | 1728x1535 | 25 | 50 | 0 |
| Phone / populated report, compact rating | [22098:58767](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58767&m=dev) | 375x10589 | 25 | 140 | 4 |
| Phone / populated report variant | [22098:59283](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-59283&m=dev) | 375x10589 | 25 | 153 | 4 |
| Phone / populated report variant | [22098:59799](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-59799&m=dev) | 375x10589 | 22 | 194 | 4 |
| Phone / choose locations | [22098:60232](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-60232&m=dev) | 375x1761 | 33 | 56 | 6 |
| Phone / choose groups | [22098:60368](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-60368&m=dev) | 375x1782 | 32 | 64 | 6 |
| Phone / choose business profile | [22098:60494](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-60494&m=dev) | 375x1646 | 24 | 47 | 4 |
| Phone / reviews | [22098:60619](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-60619&m=dev) | 375x938 | 19 | 19 | 0 |
| **Total** | | | **521** | **2,045** | **80** |

Six notes on the canvas, not extra screens: [Table selector view if any](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57811&m=dev) · [Graph selector view if any](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57812&m=dev) · [Emotion ai - alt online reputation](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57813&m=dev) · [Location and group selection flow if emotion ai enabled for locations](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58641&m=dev) · [Location and group selection flow if emotion ai hasn’t been requested](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58642&m=dev) · [Modals](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58643&m=dev).

## What the repository can prove

- The [inventory](inventory.json) lists **2,125** instances grouped under **107** main component IDs, which correspond to **92** distinct full component keys. Compare `keyGroup` only within this snapshot. Each `uses` entry is a frame ID and **[shown, hidden]** pair. `sample` is one placement, not a component definition. The [December census](../../../../research/design/2026-12-product-figma-inventory/inventory/v1-dev-reputation.md#emotion-ai) groups by **66 owners**, not individual variants.
- **32** IDs matched definitions by exact key in the [Design Kit](https://www.figma.com/design/8QpdzNKUeLPAhBzcUkzeuV/?node-id=1-7113&m=dev); **29** matched [older V1 Components](https://www.figma.com/design/OkXCFToKDIyje58fjdIoXt/?node-id=2004-13937&m=dev). One is [local Reputation navigation](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57388&m=dev). The inventory’s `kit` and `v1` values are the matching node IDs in those files. Key equality alone does not establish version, styling overrides or app support.
- Of the remaining 45, **10** matched a published component key, **4** matched a published set only and **31** have placement evidence without an exact source match in the searches. Do not assign those by name. Use [the icon catalogue](icons.md) and inspect the actual placements. The repo holds references, not an editable library mirror.
- **36** returned interaction records are hover changes to a state layer. They do not prove click, keyboard or navigation behavior. Code Connect returned empty maps at **20** inspected nodes, listed in the inventory. This is not a check of every node in the file. Verify the [consuming app’s public Common UI exports](../../../../knowledge/implementation/README.md) before choosing a component. No global token or new logo approval follows from this audit.
- The [visual audit](audit.md) explains what matches, what changed and how to repeat the checks. The repo includes the 11 widgets, two full populated screens and one phone detail as PNGs. Other states are linked, not republished. Keep account screenshots, real names, source images of people and private URLs out of additional exports.

## Evidence freshness

- Observed through: `2026-12-13`
- Source revision: `Figma ExtibQ2Swr89k1Wh13gKM7, page 14485:76033, read 2026-12-13`
- Re-verify on or before: `2027-03-13`

# Emotion AI · icon catalogue

[Dev Mode guide](README.md) · [Component records](inventory.json) · [Common UI contract](../../../../knowledge/implementation/README.md)

**37 main component IDs** in the three icon families. Of these, 32 UI variants resolve to **30 distinct SVG files**. Identical bytes share one path; identical names do not guarantee identical size, geometry or colour. The other five IDs are third-party marks. Keep them in context, not in the reusable pack.

Each row links the **containing instance** in the dashboard. For a nested ID (`I…;…`), inspect that child inside the instance. **Kit** is a key-matched definition, not an instruction to replace a local override. Previews use a 24 px box; use the **visible size** column to size the artwork, and size the interactive target separately. White checks belong on a dark checked field; pale close/check-circle glyphs are from a coloured success message. Do not recolour, infer contrast from GitHub’s background or use these previews as buttons.

## Reporting and controls

| Preview | Variant · component | Visible size (px) | Inspect placement · nested ID | Source |
|---|---|---|---|---|
| <img src="../help.svg" width="24" height="24" alt="help circle"> | help circle · `161:11750` | 22 | [Open](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57649&m=dev) · `I22098:57649;12115:33615` | [SVG](../help.svg) |
| <img src="../refresh.svg" width="24" height="24" alt="refresh"> | refresh · `161:11748` | 24 | [Open](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57652&m=dev) · `I22098:57652;11968:10869` | [SVG](../refresh.svg) |
| <img src="../decrease.svg" width="24" height="24" alt="trend down"> | trend down · `161:11728` | 16 | [Open](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57652&m=dev) · `I22098:57652;11671:8253` | [SVG](../decrease.svg) |
| <img src="../increase.svg" width="24" height="24" alt="trend up"> | trend up · `161:11730` | 16 | [Open](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57652&m=dev) · `I22098:57652;11671:8268` | [SVG](../increase.svg) |
| <img src="icons/arrow-selector-161-11746.svg" width="24" height="24" alt="arrow selector"> | arrow selector · `161:11746` | 14, 16 | [Open](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57654&m=dev) · `I22098:57654;11671:10123` | [SVG](icons/arrow-selector-161-11746.svg) |
| <img src="icons/star-161-15122.svg" width="24" height="24" alt="star"> | star · `161:15122` | 16, 24 | [Open](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57810&m=dev) · `I22098:57810;12073:8689` | [SVG](icons/star-161-15122.svg) |
| <img src="icons/check-10020-5391.svg" width="24" height="24" alt="check"> | check · `10020:5391` | 12 | [Open](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57645&m=dev) · `I22098:57645;9779:37063;9766:46752;9766:43456` | [SVG](icons/check-10020-5391.svg) |
| <img src="icons/check-circle-10020-4127.svg" width="24" height="24" alt="check circle"> | check circle · `10020:4127` | 20 | [Open](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58009&m=dev) · `I22098:58009;209:1670;20:11110` | [SVG](icons/check-circle-10020-4127.svg) · [Kit](https://www.figma.com/design/8QpdzNKUeLPAhBzcUkzeuV/?node-id=1-7841&m=dev) |
| <img src="icons/close-10020-4135.svg" width="24" height="24" alt="close"> | close · `10020:4135` | 20 | [Open](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58009&m=dev) · `I22098:58009;209:1673;20:11110` | [SVG](icons/close-10020-4135.svg) · [Kit](https://www.figma.com/design/8QpdzNKUeLPAhBzcUkzeuV/?node-id=1-7849&m=dev) |
| <img src="icons/close-13210-97099.svg" width="24" height="24" alt="close"> | close · `13210:97099` | 20 | [Open](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58109&m=dev) · `22098:58109` | [SVG](icons/close-13210-97099.svg) · [Kit](https://www.figma.com/design/8QpdzNKUeLPAhBzcUkzeuV/?node-id=1-7849&m=dev) |
| <img src="icons/close-161-11752.svg" width="24" height="24" alt="close"> | close · `161:11752` | 16, 24 | [Open](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57614&m=dev) · `I22098:57614;9964:169045;32:1345` | [SVG](icons/close-161-11752.svg) |
| <img src="icons/calendar-161-11722.svg" width="24" height="24" alt="calendar"> | calendar · `161:11722` | 18 | [Open](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57642&m=dev) · `I22098:57642;32:1617` | [SVG](icons/calendar-161-11722.svg) |
| <img src="icons/search-13210-97073.svg" width="24" height="24" alt="search"> | search · `13210:97073` | 14 | [Open](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57645&m=dev) · `I22098:57645;9857:140373;9766:51393` | [SVG](icons/search-13210-97073.svg) · [Kit](https://www.figma.com/design/8QpdzNKUeLPAhBzcUkzeuV/?node-id=1-7823&m=dev) |
| <img src="icons/search-161-11726.svg" width="24" height="24" alt="search"> | search · `161:11726` | 18, 24 | [Open](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57828&m=dev) · `22098:57828` | [SVG](icons/search-161-11726.svg) |
| <img src="icons/search-13224-102200.svg" width="24" height="24" alt="search"> | search · `13224:102200` | 14 | [Open](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58418&m=dev) · `I22098:58418;9766:51388;9766:51393` | [SVG](icons/search-13224-102200.svg) · [Kit](https://www.figma.com/design/8QpdzNKUeLPAhBzcUkzeuV/?node-id=1-7823&m=dev) |

## Movement and navigation

| Preview | Variant · component | Visible size (px) | Inspect placement · nested ID | Source |
|---|---|---|---|---|
| <img src="icons/arrow-right-161-11742.svg" width="24" height="24" alt="arrow right"> | arrow right · `161:11742` | 16, 18, 20 | [Open](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57610&m=dev) · `I22098:57610;22098:57401` | [SVG](icons/arrow-right-161-11742.svg) |
| <img src="icons/shop-161-11724.svg" width="24" height="24" alt="shop"> | shop · `161:11724` | 20 | [Open](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57610&m=dev) · `I22098:57610;22098:57406` | [SVG](icons/shop-161-11724.svg) |
| <img src="icons/arrow-down-13210-97083.svg" width="24" height="24" alt="arrow down"> | arrow down · `13224:102210` | 16, 24 | [Open](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57635&m=dev) · `I22098:57635;9129:140279` | [SVG](icons/arrow-down-13210-97083.svg) · [Kit](https://www.figma.com/design/8QpdzNKUeLPAhBzcUkzeuV/?node-id=1-7833&m=dev) |
| <img src="icons/arrow-down-13210-97083.svg" width="24" height="24" alt="arrow down"> | arrow down · `13210:97083` | 16, 24 | [Open](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57638&m=dev) · `I22098:57638;9766:48632` | [SVG](icons/arrow-down-13210-97083.svg) · [Kit](https://www.figma.com/design/8QpdzNKUeLPAhBzcUkzeuV/?node-id=1-7833&m=dev) |
| <img src="icons/arrow-up-13210-97085.svg" width="24" height="24" alt="arrow up"> | arrow up · `13210:97085` | 16, 24 | [Open](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57645&m=dev) · `I22098:57645;9779:33572` | [SVG](icons/arrow-up-13210-97085.svg) · [Kit](https://www.figma.com/design/8QpdzNKUeLPAhBzcUkzeuV/?node-id=1-7835&m=dev) |
| <img src="icons/arrow-left-13210-97087.svg" width="24" height="24" alt="arrow left"> | arrow left · `13210:97087` | 16 | [Open](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57657&m=dev) · `I22098:57657;12068:5953;20:11107` | [SVG](icons/arrow-left-13210-97087.svg) · [Kit](https://www.figma.com/design/8QpdzNKUeLPAhBzcUkzeuV/?node-id=1-7837&m=dev) |
| <img src="icons/arrow-right-13210-97089.svg" width="24" height="24" alt="arrow right"> | arrow right · `13210:97089` | 16 | [Open](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57657&m=dev) · `I22098:57657;12068:5957;20:11107` | [SVG](icons/arrow-right-13210-97089.svg) · [Kit](https://www.figma.com/design/8QpdzNKUeLPAhBzcUkzeuV/?node-id=1-7839&m=dev) |
| <img src="icons/settings-20336-22381.svg" width="24" height="24" alt="settings"> | settings · `20336:22381` | 24 | [Open](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58792&m=dev) · `22098:58792` | [SVG](icons/settings-20336-22381.svg) · [Kit](https://www.figma.com/design/8QpdzNKUeLPAhBzcUkzeuV/?node-id=1-7870&m=dev) |
| <img src="icons/menu-20336-22411.svg" width="24" height="24" alt="menu"> | menu · `20336:22411` | 24 | [Open](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-59250&m=dev) · `I22098:59250;268:1712;20:11113` | [SVG](icons/menu-20336-22411.svg) · [Kit](https://www.figma.com/design/8QpdzNKUeLPAhBzcUkzeuV/?node-id=1-7898&m=dev) |
| <img src="icons/arrow-long-right-161-11756.svg" width="24" height="24" alt="arrow long right"> | arrow long right · `161:11756` | 16 | [Open](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57350&m=dev) · `I22098:57350;11988:2791` | [SVG](icons/arrow-long-right-161-11756.svg) |
| <img src="icons/arrow-left-161-11740.svg" width="24" height="24" alt="arrow left"> | arrow left · `161:11740` | 18 | [Open](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58467&m=dev) · `22098:58467` | [SVG](icons/arrow-left-161-11740.svg) |
| <img src="icons/dots-vertical-161-11779.svg" width="24" height="24" alt="dots vertical"> | dots vertical · `161:11779` | 18 | [Open](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58540&m=dev) · `I22098:58540;11398:65782` | [SVG](icons/dots-vertical-161-11779.svg) |
| <img src="icons/arrow-long-left-161-11758.svg" width="24" height="24" alt="arrow long left"> | arrow long left · `161:11758` | 18 | [Open](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58764&m=dev) · `22098:58764` | [SVG](icons/arrow-long-left-161-11758.svg) |
| <img src="icons/arrow-down-161-11736.svg" width="24" height="24" alt="arrow down"> | arrow down · `161:11736` | Hidden only | [Open](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-60275&m=dev) · `22098:60275` | [SVG](icons/arrow-down-161-11736.svg) |
| <img src="icons/arrow-left-161-11740.svg" width="24" height="24" alt="arrow left"> | arrow left · `20336:22504` | 18 | [Open](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-60323&m=dev) · `I22098:60323;1090:4024` | [SVG](icons/arrow-left-161-11740.svg) · [Kit](https://www.figma.com/design/8QpdzNKUeLPAhBzcUkzeuV/?node-id=1-7837&m=dev) |
| <img src="icons/arrow-right-20336-22506.svg" width="24" height="24" alt="arrow right"> | arrow right · `20336:22506` | 18 | [Open](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-60323&m=dev) · `I22098:60323;1090:4041` | [SVG](icons/arrow-right-20336-22506.svg) · [Kit](https://www.figma.com/design/8QpdzNKUeLPAhBzcUkzeuV/?node-id=1-7839&m=dev) |
| <img src="icons/arrow-down-10020-4119.svg" width="24" height="24" alt="arrow down"> | arrow down · `10020:4119` | 24 | [Open](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-60446&m=dev) · `I22098:60446;9198:147321` | [SVG](icons/arrow-down-10020-4119.svg) · [Kit](https://www.figma.com/design/8QpdzNKUeLPAhBzcUkzeuV/?node-id=1-7833&m=dev) |

## Platform marks · source references only

| Preview | Variant · component | Visible size (px) | Inspect placement · nested ID | Source |
|---|---|---|---|---|
| — | facebook · `161:11912` | 20 | [Open](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57654&m=dev) · `I22098:57654;11671:10140` | Mark only |
| — | google · `161:11892` | 20, 24, 36 | [Open](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57654&m=dev) · `I22098:57654;11671:10160` | Mark only |
| — | twitter · `161:11883` | 24, 36 | [Open](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57810&m=dev) · `I22098:57810;12073:8835` | Mark only |
| — | linkedin · `161:11915` | 24, 36 | [Open](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57810&m=dev) · `I22098:57810;12073:8876` | Mark only |
| — | instagram · `161:11889` | 36 | [Open](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57810&m=dev) · `I22098:57810;12073:8901` | Mark only |

The files come from Figma’s vector output for the listed placements. The exports can have a different intrinsic box from their instance size. The arrow-down variant `161:11736` is hidden on this page, not evidence of an active control. Wrapper instances (`icon` S/M/L), cursor annotations, chart paths, browser chrome, photos and identity marks are not additional dashboard glyphs. In app code use a supported, verified public export where available. Always pair trend direction with a number or text and give icon-only controls an accessible name.

## Evidence freshness

- Observed through: `2026-12-13`
- Source revision: `Figma ExtibQ2Swr89k1Wh13gKM7, page 14485:76033, read 2026-12-13`
- Re-verify on or before: `2027-03-13`

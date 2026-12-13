# Emotion AI · component finder

[Dev Mode guide](README.md) · [37 icon IDs](icons.md) · [All placements by frame](inventory.json) · [Implementation guidance](../../../../knowledge/implementation/README.md)

These **70 non-icon IDs** include variants, wrappers and annotations. They are not 70 new components to build. Start with **Inspect** to see a placement. A nested ID beginning with `I` identifies the child inside the linked instance. Shown counts exclude hidden layers, not clipping. Zero means no visible use here.

- **Kit**, **V1** and **Local** link to definitions matched by key or found in the source file. Check the actual overrides in the placement.
- **published variant** means a component key matched in the library directory. **published set** does not establish a specific variant. See `published` in the inventory for the library name.
- **instance only** means the placement was found but the upstream source was not confirmed. For the trend and reviews modal, inspect the placement before choosing any implementation. Do not infer app support from a matching name. Historical logos, cursors and state layers are reference only.

## Report widgets

| Layer · ID | Shown | Dashboard placement | Definition or evidence |
| --- | ---: | --- | --- |
| Reviews and average rating · Graph / Property 1=Variant2 · `14740:82962` | 8 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57649&m=dev) · `22098:57649` | instance only |
| tags/color / Property 1=default, Delete=yes · `161:11858` | 80 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57649&m=dev) · `I22098:57649;12115:33808` | instance only |
| Rating Variance / Type=table · `14537:1890` | 10 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57652&m=dev) · `22098:57652` | published set |
| Online reputation · Keywords performance cloud · `14537:2213` | 5 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57653&m=dev) · `22098:57653` | published variant |
| Channel performance statistics · `14537:2417` | 7 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57654&m=dev) · `22098:57654` | published variant |
| Rating distribution over time / Type=table · `14537:2643` | 3 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57657&m=dev) · `22098:57657` | published set |
| Review counts · Reviews Rating Breakdown · `14537:2825` | 7 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57658&m=dev) · `22098:57658` | published variant |
| Reply counts · Reviews Rating Breakdown · `14537:2960` | 7 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57659&m=dev) · `22098:57659` | published variant |
| Keyword sentiment · Keywords performance cloud · `14537:3095` | 4 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57661&m=dev) · `22098:57661` | published variant |
| Impression Row · `14537:3343` | 18 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57672&m=dev) · `22098:57672` | published variant |
| Action Row · `14537:3352` | 24 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57689&m=dev) · `22098:57689` | published variant |
| Rating distribution over time / Type=graph · `14537:2498` | 4 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58892&m=dev) · `22098:58892` | published set |
| Rating Variance / Type=graph · `14537:2004` | 2 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57343&m=dev) · `22098:57343` | published set |
| Reviews and Average Ratings Graph · `14537:1659` | 1 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57698&m=dev) · `22098:57698` | published variant |
| Reviews Modal · `14537:3371` | 1 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57810&m=dev) · `22098:57810` | instance only |

## Switches and interaction layers

| Layer · ID | Shown | Dashboard placement | Definition or evidence |
| --- | ---: | --- | --- |
| graph/table selector · `14537:1887` | 13 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57651&m=dev) · `22098:57651` | published variant |
| SegmentedControl / numberOfItems=1 · `14537:1866` | 14 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57651&m=dev) · `I22098:57651;12031:55588` | [Kit](https://www.figma.com/design/8QpdzNKUeLPAhBzcUkzeuV/?node-id=350-4629&m=dev) |
| .Tab / state=default, isSelected=true, isDisabled=false · `10020:5294` | 18 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57651&m=dev) · `I22098:57651;12031:55588;350:4630` | [Kit](https://www.figma.com/design/8QpdzNKUeLPAhBzcUkzeuV/?node-id=334-64700&m=dev) |
| StateLayer / @State=Idle, affordance=Background, radius=None, inset=False, presentation=Standard · `10020:4319` | 36 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57651&m=dev) · `I22098:57651;12031:55588;350:4630;334:64701` | instance only |
| SelectionCursor / inset=false, radius=none · `10020:4301` | 0 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57651&m=dev) · `I22098:57651;12031:55588;350:4630;334:64701;77:7656` | instance only |
| .Tab / state=default, isSelected=false, isDisabled=false · `10020:5300` | 18 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57651&m=dev) · `I22098:57651;12031:55588;350:4631` | [Kit](https://www.figma.com/design/8QpdzNKUeLPAhBzcUkzeuV/?node-id=334-64706&m=dev) |

## Navigation, location chips and actions

| Layer · ID | Shown | Dashboard placement | Definition or evidence |
| --- | ---: | --- | --- |
| Reputation · `22098:57388` | 3 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57610&m=dev) · `22098:57610` | [Local](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57388&m=dev) |
| logo_small · `161:11919` | 11 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57610&m=dev) · `I22098:57610;22098:57402` | instance only |
| tags/editlocation · `14537:3361` | 4 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57614&m=dev) · `22098:57614` | published variant |
| tag_big / Property 1=Default · `161:18313` | 79 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57614&m=dev) · `I22098:57614;9964:169045` | instance only |
| btn / Size=Small, Variant=Edit, Enabled=True · `14011:149223` | 10 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57614&m=dev) · `I22098:57614;12054:196465` | [Kit](https://www.figma.com/design/8QpdzNKUeLPAhBzcUkzeuV/?node-id=431-3939&m=dev) |
| buttons/text-56-circle / Property 1=default · `11926:115820` | 4 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57644&m=dev) · `22098:57644` | [Kit](https://www.figma.com/design/8QpdzNKUeLPAhBzcUkzeuV/?node-id=1-8342&m=dev) |
| icon / Size=S · `13211:893` | 6 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57657&m=dev) · `I22098:57657;12068:5953` | [Kit](https://www.figma.com/design/8QpdzNKUeLPAhBzcUkzeuV/?node-id=20-11100&m=dev) |
| ws_nav / state=Default, Nav Type=mobile · `20602:20312` | 5 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-59250&m=dev) · `22098:59250` | [Kit](https://www.figma.com/design/8QpdzNKUeLPAhBzcUkzeuV/?node-id=268-1708&m=dev) |
| logo · `20458:49444` | 5 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-59250&m=dev) · `I22098:59250;268:1717` | [Kit](https://www.figma.com/design/8QpdzNKUeLPAhBzcUkzeuV/?node-id=207-1140&m=dev) |
| icon / Size=L · `20602:19996` | 5 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-59250&m=dev) · `I22098:59250;268:1712` | [Kit](https://www.figma.com/design/8QpdzNKUeLPAhBzcUkzeuV/?node-id=20-11103&m=dev) |
| buttons/text-56 / Property 1=disable · `11307:53070` | 6 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57848&m=dev) · `22098:57848` | [Kit](https://www.figma.com/design/8QpdzNKUeLPAhBzcUkzeuV/?node-id=1-8353&m=dev) |
| Cursors / Figma / Color=Green · `1:2331` | 6 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57878&m=dev) · `22098:57878` | instance only |
| Toast / Style=success-default · `11307:53098` | 2 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58009&m=dev) · `22098:58009` | [Kit](https://www.figma.com/design/8QpdzNKUeLPAhBzcUkzeuV/?node-id=209-1668&m=dev) |
| icon / Size=M · `10109:37749` | 4 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58009&m=dev) · `I22098:58009;209:1670` | [Kit](https://www.figma.com/design/8QpdzNKUeLPAhBzcUkzeuV/?node-id=20-11102&m=dev) |
| tag_big / Property 1=Default · `14537:3441` | 2 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58041&m=dev) · `22098:58041` | [Kit](https://www.figma.com/design/8QpdzNKUeLPAhBzcUkzeuV/?node-id=739-4661&m=dev) |
| buttons/text-56 / Property 1=default · `11307:53066` | 10 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58055&m=dev) · `22098:58055` | [Kit](https://www.figma.com/design/8QpdzNKUeLPAhBzcUkzeuV/?node-id=1-8349&m=dev) |

## Filters, inputs and selection

| Layer · ID | Shown | Dashboard placement | Definition or evidence |
| --- | ---: | --- | --- |
| Filter-header · `13224:102326` | 6 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57635&m=dev) · `22098:57635` | [V1](https://www.figma.com/design/OkXCFToKDIyje58fjdIoXt/?node-id=9129-140315&m=dev) |
| input-wrapper · `13224:102331` | 2 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58418&m=dev) · `I22098:58418;9766:51388` | [V1](https://www.figma.com/design/OkXCFToKDIyje58fjdIoXt/?node-id=9766-51384&m=dev) |
| Filter List/sub-selection / Expanded=False · `13211:802` | 0 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57625&m=dev) · `22098:57625` | [V1](https://www.figma.com/design/OkXCFToKDIyje58fjdIoXt/?node-id=9781-45297&m=dev) |
| Filter List/sub-selection / Expanded=True · `13211:799` | 5 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57636&m=dev) · `22098:57636` | [V1](https://www.figma.com/design/OkXCFToKDIyje58fjdIoXt/?node-id=9766-48576&m=dev) |
| Filter List/nested-selection / Expanded=False · `13211:824` | 4 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57646&m=dev) · `22098:57646` | [V1](https://www.figma.com/design/OkXCFToKDIyje58fjdIoXt/?node-id=9779-36123&m=dev) |
| checkbox_item / Selected=True · `13211:779` | 58 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57636&m=dev) · `I22098:57636;9766:48569` | [V1](https://www.figma.com/design/OkXCFToKDIyje58fjdIoXt/?node-id=9129-140316&m=dev) |
| radio_btn / Selected=False · `11307:53150` | 12 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57636&m=dev) · `I22098:57636;9766:48569;9766:46752` | [V1](https://www.figma.com/design/OkXCFToKDIyje58fjdIoXt/?node-id=9779-35417&m=dev) |
| checkbox_item_list · `13211:789` | 5 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57636&m=dev) · `I22098:57636;9766:48541` | [V1](https://www.figma.com/design/OkXCFToKDIyje58fjdIoXt/?node-id=9766-48531&m=dev) |
| checkbox / Selected=False · `11307:52725` | 121 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57636&m=dev) · `I22098:57636;9766:48541;9766:46739;9766:46752` | [V1](https://www.figma.com/design/OkXCFToKDIyje58fjdIoXt/?node-id=9766-43460&m=dev) |
| radio_btn / Selected=True · `11307:53147` | 8 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57638&m=dev) · `I22098:57638;9766:46752` | [V1](https://www.figma.com/design/OkXCFToKDIyje58fjdIoXt/?node-id=9779-35414&m=dev) |
| checkbox_item_list · `13224:102348` | 6 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57639&m=dev) · `22098:57639` | [V1](https://www.figma.com/design/OkXCFToKDIyje58fjdIoXt/?node-id=9766-48531&m=dev) |
| checkbox_item / Selected=True · `13224:102338` | 24 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57639&m=dev) · `I22098:57639;9766:46739` | [V1](https://www.figma.com/design/OkXCFToKDIyje58fjdIoXt/?node-id=9129-140316&m=dev) |
| field_description · `161:15124` | 8 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57642&m=dev) · `22098:57642` | instance only |
| Filter List/nested-selection / Expanded=True · `13211:808` | 5 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57645&m=dev) · `22098:57645` | [V1](https://www.figma.com/design/OkXCFToKDIyje58fjdIoXt/?node-id=9779-33568&m=dev) |
| input-wrapper · `13211:772` | 5 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57645&m=dev) · `I22098:57645;9857:140373` | [V1](https://www.figma.com/design/OkXCFToKDIyje58fjdIoXt/?node-id=9766-51384&m=dev) |
| checkbox / Selected=True · `11307:52722` | 27 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57645&m=dev) · `I22098:57645;9779:37063;9766:46752` | [V1](https://www.figma.com/design/OkXCFToKDIyje58fjdIoXt/?node-id=9766-43458&m=dev) |
| Filter Panel / Property 1=Default · `13224:103153` | 2 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58418&m=dev) · `22098:58418` | [V1](https://www.figma.com/design/OkXCFToKDIyje58fjdIoXt/?node-id=9779-4266&m=dev) |
| Filter List/sub-selection / Expanded=False · `13224:102361` | 5 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58418&m=dev) · `I22098:58418;9766:51235` | [V1](https://www.figma.com/design/OkXCFToKDIyje58fjdIoXt/?node-id=9781-45297&m=dev) |
| Filter List/sub-selection / Expanded=True · `13224:102358` | 2 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58418&m=dev) · `I22098:58418;9766:51143` | [V1](https://www.figma.com/design/OkXCFToKDIyje58fjdIoXt/?node-id=9766-48576&m=dev) |
| checkbox_item / Selected=False · `13211:784` | 1 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58609&m=dev) · `I22098:58609;9766:51187;9766:48541;9766:48518` | [V1](https://www.figma.com/design/OkXCFToKDIyje58fjdIoXt/?node-id=9781-42874&m=dev) |

## Location lists, groups and pagination

| Layer · ID | Shown | Dashboard placement | Definition or evidence |
| --- | ---: | --- | --- |
| Locations header · `12606:34343` | 3 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58428&m=dev) · `22098:58428` | [V1](https://www.figma.com/design/OkXCFToKDIyje58fjdIoXt/?node-id=9860-241021&m=dev) |
| .row/Location Row · `12745:154193` | 26 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58452&m=dev) · `22098:58452` | [V1](https://www.figma.com/design/OkXCFToKDIyje58fjdIoXt/?node-id=9129-141169&m=dev) |
| .row / Row Type=group_row · `14479:59530` | 10 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58540&m=dev) · `22098:58540` | [V1](https://www.figma.com/design/OkXCFToKDIyje58fjdIoXt/?node-id=9198-147375&m=dev) |
| .row / Row Type=Row Type8 · `14479:59549` | 4 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58542&m=dev) · `22098:58542` | [V1](https://www.figma.com/design/OkXCFToKDIyje58fjdIoXt/?node-id=11054-47245&m=dev) |
| .row / Row Type=group_row · `13224:103120` | 20 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58670&m=dev) · `22098:58670` | [V1](https://www.figma.com/design/OkXCFToKDIyje58fjdIoXt/?node-id=9198-147375&m=dev) |
| .row / Row Type=Row with checkbox · `13224:103143` | 8 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58672&m=dev) · `22098:58672` | [V1](https://www.figma.com/design/OkXCFToKDIyje58fjdIoXt/?node-id=11290-39095&m=dev) |
| Location selection / Property 1=Locations · `20602:20342` | 1 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-60258&m=dev) · `22098:60258` | [Kit](https://www.figma.com/design/8QpdzNKUeLPAhBzcUkzeuV/?node-id=1090-4088&m=dev) |
| Tasks header / Property 1=Default · `20336:22453` | 3 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-60284&m=dev) · `22098:60284` | [V1](https://www.figma.com/design/OkXCFToKDIyje58fjdIoXt/?node-id=9854-240771&m=dev) |
| elements/paginator-numberic / Property 1=Mobile · `20336:22689` | 3 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-60323&m=dev) · `22098:60323` | [Kit](https://www.figma.com/design/8QpdzNKUeLPAhBzcUkzeuV/?node-id=1090-4022&m=dev) |
| Location selection / Property 1=Groups · `20602:20345` | 1 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-60394&m=dev) · `22098:60394` | [Kit](https://www.figma.com/design/8QpdzNKUeLPAhBzcUkzeuV/?node-id=1090-4090&m=dev) |
| .row / Row Type=group_row · `11307:52850` | 1 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-60440&m=dev) · `22098:60440` | [V1](https://www.figma.com/design/OkXCFToKDIyje58fjdIoXt/?node-id=9198-147375&m=dev) |
| .row / Row Type=Row Type8 · `12976:112077` | 4 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-60442&m=dev) · `22098:60442` | [V1](https://www.figma.com/design/OkXCFToKDIyje58fjdIoXt/?node-id=11054-47245&m=dev) |
| .row / Row Type=group_row · `11921:55129` | 9 | [Inspect](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-60446&m=dev) · `22098:60446` | [V1](https://www.figma.com/design/OkXCFToKDIyje58fjdIoXt/?node-id=9198-147375&m=dev) |

## Evidence freshness

- Observed through: `2026-12-13`
- Source revision: `Figma ExtibQ2Swr89k1Wh13gKM7, page 14485:76033, read 2026-12-13`
- Re-verify on or before: `2027-03-13`

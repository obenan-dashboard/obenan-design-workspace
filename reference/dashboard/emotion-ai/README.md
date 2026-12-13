# Emotion AI · location rating review

**Can you tell which location improved and by how much?** In **Your locations**,
the old “By month” line showed a shape without a scale. The new row puts
**Last year → Selected period → Change** together. Westpark München went
from **4.08 to 4.49 (+0.41 stars)** across the two periods. You can still
open a location to see when its rating changed.

![The same four locations before and after replacing the miniature charts with two dated ratings and a signed difference](Emotion-AI-Rating-Before-After.png)

[Desktop](comparison-1440.png) · [Phone](comparison-375.png) · [Interactive HTML](Obenan-Emotion-AI-Figma.html)

## Try it in two minutes

Open the HTML link above, choose **Download raw file** on GitHub, then
open the saved file in a browser. It works offline with fictional reviews.
This is the **13 December 2026 proposal**, not the live application.

1. Choose **All 100** in the location bar. Check the monthly trend. It shows
   one rating across the selected reviews, not a hundred overlapping lines.
2. Scroll to **Your locations**. Search for **Seetor Leipzig**. The first
   number is the same dates last year, the second is the selected period:
   **4.30 → 4.44 (+0.14)**, with **34** reviews in the selected period.
3. Open the location name for its monthly trend. Use **← All 100 locations**
   to return to the same search. Open the **34** to inspect the reviews.
4. Clear the search and try **Westpark Dortmund**. Its **−0.04** is a
   small decline, not zero. On a phone the three labels stay with the values.

**For the next iteration:** Is the same period last year the right default?
Should arrows start at **±0.15 stars**, as in this version? Should branches
with no reviews in the selected period get their own list? They are currently
omitted. A branch with current reviews but no history stays visible with
a dash. When reporting feedback, include the location, period, filter,
screen width and what you expected to see. Use the demo, not customer data.

**Revision note:** This repo version corrects one rounding edge in the
earlier handoff. Under **Last 6 months**, Westpark Köln now reads
**4.23 → 4.37 (+0.14)**. The prior 4.225 had rounded down to 4.22 and
incorrectly triggered the arrow. The default comparison above is unchanged.

## Original Figma designs

**Building or checking a design?** The [Dev Mode guide](dev-mode/README.md)
links each state to the exact layer, icon files and component evidence.
It also explains where the prototype intentionally differs.

The source frames establish the visual treatment. **The new comparison is
a product proposal, not a field specification from Figma.** The PNGs below
are direct V1 exports; open them here without a Figma login. The Figma links
open the editable source for people who already have access.

- **Populated desktop:** [1728 × 7425 PNG](figma-desktop.png) · [Figma](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57580)
- **Populated phone:** [375 × 10589 PNG](figma-phone.png) · [Figma](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58767) · [rating detail](figma-phone-variance.png) · [detail in Figma](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22212-208828)
- **Picking locations:** [desktop](../../../research/design/2026-12-product-figma-inventory/screens/v1-dev-reputation/emotion-ai--emotion-ai.png) · [phone](../../../research/design/2026-12-product-figma-inventory/screens/v1-dev-reputation/emotion-ai--emotion-ai-mobile.png). These are not populated reports.

| Original desktop widget | Local export | What to compare |
| --- | --- | --- |
| Reviews and average rating | [PNG](figma-trend.png) · [Figma](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57649) | Plot, marker and legend |
| Rating variance | [PNG](rating.png) · [Figma](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57652) | Names, addresses and change indicators |
| Online reputation | [PNG](figma-reputation.png) · [Figma](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57653) | Keyword rows and sentiment mix |
| Platform overview | [PNG](figma-platform.png) · [Figma](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57654) | Column rhythm and source labels |
| Rating distribution over time | [PNG](figma-distribution.png) · [Figma](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57657) | Months and directional pills |
| Reviews rating breakdown | [PNG](figma-ratings.png) · [Figma](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57658) | One to five stars |
| Replies rating breakdown | [PNG](figma-replies.png) · [Figma](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57659) | Reply distribution, not review volume |
| Review velocity | [PNG](figma-velocity.png) · [Figma](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57660) | Current and previous counts |
| Keywords Performance Cloud | [PNG](keywords.png) · [Figma](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57661) | Bar ends, lighting and legend |
| Latest impression | [PNG](figma-impressions.png) · [Figma](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57662) | Location cards and update time |
| AI driven action planning | [PNG](figma-actions.png) · [Figma](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57679) | Action grouping and spacing |

### Other frames on the Emotion AI page

[Open the source page](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=14485-76033) · [December inventory](../../../research/design/2026-12-product-figma-inventory/inventory/v1-dev-reputation.md#emotion-ai).
These are source links, not additional local PNGs or proposed destinations.
Frame numbers distinguish variants with identical names in Figma.

- Other desktop component sets: [57272](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57272) · [57415](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57415) · [57696](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57696)
- Desktop states: [57814](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57814) · [57879](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57879) · [57944](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57944) · [58010](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58010)
- Phone states: [58086](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58086) · [58170](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58170) · [58237](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58237) · [58312](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58312)
- Other long phone reports: [59283](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-59283) · [59799](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-59799)
- Other phone states: [60232](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-60232) · [60368](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-60368) · [60619](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-60619)
- [Locations](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58388) · [Groups](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58516) · [Google account](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58644) · [Tasks](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-58646) · [Add Auto Response Rule](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-60494)

## For designers and agents

Start with the [visual brief and comparison rules](../../../knowledge/product/EMOTION_AI_VISUAL_REFERENCE.md)
and [dashboard playbook](../../../knowledge/product/DASHBOARD_PLAYBOOK.md).
For a blind test, reserve this folder’s screenshots and completed example
until the independent result is frozen. The older [material study](index.html)
tests components with its neighbouring files. **It is not the PM prototype.**

When revising the proposal, update the HTML, paired comparison and viewport
captures together. Recheck the [demo tests](../../../tests/emotion-review.test.mjs)
and [review checklist](../../../spec/learnings/testing-emotion-ratings.md).
Keep source PNGs distinct from browser captures. Figma’s sample numbers, browser
chrome, avatar and historical identity are not instructions for a new build.
The source is dated 13 December 2026; recheck it before implementation.

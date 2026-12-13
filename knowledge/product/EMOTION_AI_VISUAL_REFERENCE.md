# Emotion AI · compare a portfolio, then open the reviews

**A matching material is not a fixed chart.** A merchant needs to see what
changed, where it happened and which reviews support it. Use [the playbook](DASHBOARD_PLAYBOOK.md)
to choose the mode first. A reproduction needs a target state and viewport.
For an independent build use the written brief, local CSS and icons; reserve
the PNGs and worked example for review if the exercise is blind.

## Start with the correct state

- **Picking locations:** see the desktop and phone picker in the
  [module index](DASHBOARD_MODULES.md). Do not use it as the populated screen.
- **Analyzing reviews:** start in Reputation → Emotion AI. Wide screens:
  horizontal navigation, sticky pale tray with three white location chips,
  remaining count and Edit, centered light 56 px title, then a 256 px
  filter column beside the report. Use 24 px gutters and gaps. At narrow
  widths summarize the scope, retain Edit and open Filters as a sheet.
  Keep period, language, sentiment and source visible or retrievable.
  Check [§6.10 and §10 of the dated product map](UI_UX_KNOWLEDGE_DOC.md)
  before assuming scope or opening any account. Source observation is
  not deployment proof. Even viewing a customer page can save changes.
- **Investigating:** put one count-backed outlier and its review action
  within reach, followed by period totals, trend, location comparison,
  theme sentiment and keyword detail. Preserve the active period and
  branch when opening a review; Back restores search, page and focus.
  This order is a revised workflow, not a claim about a shipped screen.
- **No matches:** show which filters excluded data and offer Reset. Never
  translate positive-only results into "no complaints." Keep unmeasured
  ratings distinct from zero reviews. Label partial months and missing
  comparisons. Keep scope intact while loading or retrying.

## Local material kit

Open the [working study](../../reference/dashboard/emotion-ai/index.html)
from a local checkout, keeping its folder together. It is an offline
material and scale test, not the application. No build, packages, account
or remote images. Switch between 1, 3 and 100 locations. Search for 100,
open Location 100 and expand a month. Check the review count, then
press Escape. Verify that focus and the query survive, clear the query,
page through and change the scope again. The search narrows only the
comparison table; the scope controls change the whole report.

Use [materials.css](../../reference/dashboard/emotion-ai/materials.css)
under an `.eai` root for offline work. These are local V1 values,
not global typography decisions. For app code check the supported
[Common UI exports](../implementation/README.md) at the installed revision;
do not paste this CSS over the application.

| Part | Reference | Adaptation |
|---|---|---|
| Section | Helvetica Neue Light 32/38; 3% black on white, 30 px radius, 12 px surround and gap. | 22/26 heading on phone. Let long headings wrap. |
| Content | White well, 20 px radius, layered shadow. Tables use 20 px padding and plots 32 px. | Keep an aligned inset; stack secondary details before shrinking labels. |
| Location | Name 16/20, address 14/18, headers 12/16. | Hairlines between rows, numerals aligned, darker secondary ink for contrast. |
| Change | 28 px pill, 8 px sides, 4 px gap, 16 px arrows on 8% tint. | Include sign or direction in text. No arrow without a comparable period. |
| Sentiment | Positive #1BC47D, negative #FF4A4A, neutral #FFAD4A, in that order. 22 px bars, 40 px radius, inset light and tinted lift. White legend pills, 8 px dots. | Preserve proportions, omit zero segments, put counts outside small marks. Pair every colour with text. |

Use the exported [help](../../reference/dashboard/emotion-ai/help.svg),
[refresh](../../reference/dashboard/emotion-ai/refresh.svg),
[increase](../../reference/dashboard/emotion-ai/increase.svg) and
[decrease](../../reference/dashboard/emotion-ai/decrease.svg) assets.
Do not draw replacements or show an inert refresh control.

## Scale check

Show **one review-weighted monthly series** and optional prior period.
Sum star values and divide by rated review count; do not average branch
averages. One five-star review and nine one-star reviews produce **1.40**,
not 3.00. This is the proposed aggregation for the redesign; agree the
metric with product before replacing an existing calculation.
Use a separate volume plot with the same month axis. In the trend context
amber represents rating and pink #FE5B9A volume; label both explicitly.
Keep an exact value available without hovering.
Compare branches in a searchable paged list with the ability to isolate one.
Do not draw one series per site or put a 4,000 px plot in a small viewport.
See [portfolio.js](../../reference/dashboard/emotion-ai/portfolio.js) and
[the checks](../../tests/emotion-materials.test.mjs).

## Visual checks after the build

At 375, 768 and 1440 px, check the selected branch, disabled and empty
states, legend, edge columns and return path. These exports demonstrate
surface treatment, not live metrics. Do not copy their numbers, axes or
customer content, or use the PNG as a rendered control.

[Rating Variance · 22098:57652](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57652)

![Table surface and change indicators](../../reference/dashboard/emotion-ai/rating.png)

[Keywords Performance Cloud · 22098:57661](https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=22098-57661)

![Keyword bar material and sentiment legend](../../reference/dashboard/emotion-ai/keywords.png)

## Evidence freshness

- Observed through: `2026-12-13`
- Source revision: `Figma ExtibQ2Swr89k1Wh13gKM7 22098:57652 and 22098:57661`
- Re-verify on or before: `2027-03-13`

Dashboard shell and scale cross-check: whole-brain `2331b0bf`,
EmotionAi page, TopHeader, ReviewsRatingChart and RatingVarianceChart
(source only). This study is neither a live-account audit nor design sign-off.

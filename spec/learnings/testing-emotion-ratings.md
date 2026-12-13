# Testing a portfolio rating comparison

**Category:** Testing
**Last Updated:** 2026-12-13

## Related files

- [Review page](../../reference/dashboard/emotion-ai/README.md)
- [Standalone demo](../../reference/dashboard/emotion-ai/Obenan-Emotion-AI-Figma.html)
- [Visual rules](../../knowledge/product/EMOTION_AI_VISUAL_REFERENCE.md)
- [Regression tests](../../tests/emotion-review.test.mjs)

## Findings · 2026-12-13

**Ask two different questions.** A location row must tell a reader the
baseline, outcome and magnitude without hover. A monthly chart tells them
when it happened. The [matched rows](../../reference/dashboard/emotion-ai/Emotion-AI-Rating-Before-After.png)
show why a tiny line cannot replace the first answer. Test that the second
answer is still reachable and still has the same filters.

**Separate display rounding from aggregation.** Never average already
rounded branch ratings. Sum individual stars and divide by rated reviews.
Only then round each period to hundredths and subtract those displayed
values. In this demo, multiplying 4.225 by 100 in binary floating point
put the result just below 422.5. Westpark Köln then got an extra hundredth
of change and an unjustified arrow. A regression must check the label
and the sign as well as chart geometry.

## Repeat the check

Run `node --test tests/emotion-review.test.mjs` from the repository root.
Then open the HTML offline. At 375, 768 and 1440 px, use **All 100**:

| Try | Expect |
| --- | --- |
| Last 365 days, no other filters | 6,774 fictional reviews, 3.86 stars. Six rows per page, four on the last page. One portfolio trend with partial December endpoints. |
| Search Seetor Leipzig | 4.30 → 4.44, +0.14. Open its name and return to the same search. Its count opens 34 matching reviews. |
| Seetor Leipzig alone, Tripadvisor, last 365 days | January 2026 has no reviews in either period. February opens two current reviews. March has prior reviews only; no current point or drawer. |
| All 100, last month, Positive | Four branches have no matching history. Prior rating and change are both unavailable. A measured tie elsewhere must read 0.00. |
| All 100, last 6 months, no other filters, Westpark Köln | 4.23 → 4.37, +0.14 with no arrow. |
| Unfiltered, sorted, page two | Print preview includes all 100 rows. Cancelling restores the page and order. |

Dates are fixed to the fixture ending 11 December 2026. A change to the
fixture requires fresh expected results and screenshots, not production
account access.

## Change log

| Date | Change |
| --- | --- |
| 2026-12-13 | Recorded the comparison, missing-month and decimal boundary cases. |

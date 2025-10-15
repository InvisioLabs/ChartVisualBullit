# Issue Backlog — Follow-up Tasks

## Typo Fix — Clarify Resize Debounce Comment
- **Location:** `src/visual.ts`
- **Problem:** The inline comment says "balance responsiveness vs. thrash", which drops the "-ing" and reads like a typo.
- **Suggested Task:** Update the wording to "thrashing" (and mirror the correction in related docs, if any) so the comment reads naturally.

## Bug Fix — Zero-to-Zero Percentage Change Handling
- **Location:** `src/data/mapDataViewToKpiRows.ts`
- **Problem:** `calculatePercentageChange` returns `-100` whenever the previous value is zero, even when the current value is also zero. A 0 → 0 change should yield `0`, not a negative spike.
- **Suggested Task:** Special-case the `current === 0 && previous === 0` path to return `0`, and add regression coverage.

## Documentation Discrepancy — Cursor Prompt Test Guidance
- **Location:** `docs/CURSOR_PROMPT.md`
- **Problem:** The document claims that `src/__tests__/parseDataView.test.ts` does not invoke the helper under test, but the file now calls `_mapDataViewToKpiRows`. The guidance is outdated.
- **Suggested Task:** Refresh the bullet so it reflects the current test coverage and avoids sending readers on a redundant follow-up.

## Test Improvement — Exercise Real Percentage Helper
- **Location:** `src/__tests__/parseDataView.test.ts`
- **Problem:** The `calculatePercentageChange` tests only recompute the expected formula inline; they never import or invoke the production helper, so regressions would slip through.
- **Suggested Task:** Import `calculatePercentageChange` (or route through `mapDataViewToKpiRows`) and assert against its actual output, covering zero, negative, and typical cases.

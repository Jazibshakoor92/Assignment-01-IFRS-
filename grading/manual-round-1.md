# Implementation manual and template: grading round 1 (draft v1)

Graded against `briefs/02-manual-brief.md`.

## Pass/fail checks

| # | Check | Result | Evidence |
|---|---|---|---|
| M1 | 3,000–4,500 body words | **Fail** | `tools/check_doc.py`: 2,214 words. Too much of the instruction is carried by tables, so the prose steps are thin. |
| M2 | Seven required elements | Pass | Sections 2, 4, 5–6, 7, 8, 10–11, 12 + `Saher_IFRS18_Template.xlsx` |
| M3 | Figures identical to paper | Pass | 1,665 / 1,920 / 1,510 / 1,060; EBITDA 2,145 → 1,965; 5.23x → 4.79x; +220 / +175 / (395); Adjusted PAT 1,038.7 |
| M4 | Every case line and cash flow mapped with citation | Pass | Table 4.1 (14 components), 4.3 (6 cash flows) |
| M5 | Citations verified | Pass | 61 citations, all in source notes (after adding paras read during research: 51, 68, 73–74, 79–81, 121, B47, B66, B84, IAS 7.14, 16, IAS 34.10) |
| M6 | Template: zero errors, checks OK, totals tie | Pass | recalc: 320 formulas, 0 errors; Checks sheet "ALL OK"; 1,665 / 1,920 / 1,510 / 1,060 |
| M7 | Reference list and unverified list | Pass | Present |

## Graded areas

| Area | Score | Evidence | What stops it being 10 |
|---|---:|---|---|
| A. Technical accuracy | 9.0 | Categories, C3–C6, C4 override of IAS 34.10, IAS 34.16A(m), IAS 7.18(b)/31/33A/34A all correctly stated. | 3.2 presents the categories as a "first that fits" sequence without saying that operating is a residual defined by exclusion (IFRS 18.52), which is the real logic; no guidance on IFRS 18.B67 judgement for FX on payables with financing elements. |
| B. Sourcing and citation | 9.0 | All paragraph citations verified. | The FY2027 "impact note" instruction has no basis stated; reference list omits the IFRS Foundation and ICAP sources that set the adoption context used in section 1. |
| C. Completeness and usability | 8.0 | Mapping, journals, control totals and checklist are executable. | No procedure for identifying MPMs across investor materials; no guidance for classifying a new account; no "common errors" section; quarterly section does not tell the user that the C5 line-by-line reconciliation comes from the Restatement sheet; MPM, covenant and cash flow sheets are hard-wired to FY2026 inputs without saying so. |
| D. Consistency with the paper | 8.5 | All figures agree. | Dates conflict: paper recommendation 8 puts Audit Committee briefing, training and the FY2027 impact note all at "Q3 FY2027"; the manual has training by 30 June 2027, the impact note in August 2027, and no Q3 FY2027 Audit Committee briefing. One of them must change. |
| E. Template quality | 9.0 | Formula-driven, 14 checks, colour-coded, period selector, worked FY2026 example. | Quarterly sheet shows IFRS 18 figures only, not the IAS 1 → IFRS 18 reconciliation; Adjusted PAT gain input is fixed to FY2026 column. |
| F. Clarity | 9.0 | Numbered steps, consistent labels. | Several sections are table-only with no instruction on what to do with the table. |

**M1 fails and the lowest area is 8.0. Improve.**

## Improvement plan for v2

1. Add prose instructions (target 3,100–3,400 words): residual logic of the operating category; classifying a new account; common errors; MPM identification procedure; interim procedure and investor-material tie-out; what to do with each table.
2. Fix the date conflict by making the paper's recommendation 8 specific (AC briefing Q3 FY2027; training by 30 June 2027; impact note in FY2027 annual report) and adding the AC briefing to the manual.
3. Template: add an IAS 1 vs IFRS 18 reconciliation block for every period on Quarterly; make the Adjusted PAT gain follow the selected period; state on each sheet which period it uses.
4. Add the IFRS Foundation and ICAP references; state the basis for the FY2027 impact note as good practice and an IAS 8 requirement whose paragraph was not verified.

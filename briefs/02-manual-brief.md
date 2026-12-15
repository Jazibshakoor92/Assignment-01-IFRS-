# Brief 2: Implementation Manual for the Finance Team

## 1. Outcome

A working manual that Saher's finance team can follow, step by step, to move from IAS 1 to IFRS 18: when each task happens, how each line item is classified, how to restate the comparative year, which new notes to prepare, how the cash flow statement and quarterly reports change, and how to prove the work is complete. It comes with an Excel template that does the restatement arithmetic and the checks.

"Done well" means a reporting accountant who has not read IFRS 18 could produce the restated comparative and the new notes correctly by following the manual and filling in the template, and every number agrees with the CFO paper.

**Done when:** the manual and template pass every check in section 5 and score at least 9.5/10 in every graded area in section 6, with grading evidence in `grading/`.

## 2. Context

- **Audience:** Saher's Financial Controller, reporting accountants, treasury and investor-relations staff. Practitioners who need instructions, examples and checks rather than argument.
- **Why it matters:** the comparative year (FY2027) is already running; the first IFRS 18 quarter ends 30 September 2027; the first IFRS 18 annual report is for the year ending 30 June 2028.
- **Work from:** case facts (user's screenshots); `sources/verified-source-notes.md`.
- **Must agree with:** `paper/Saher_IFRS18_CFO_Paper.md` (final v3): same classifications, same figures (operating profit 1,665; profit before financing and income taxes 1,920; EBITDA 1,965; cover 4.79x; operating cash flow +220; Adjusted PAT 1,038.7), same dates and same recommendations. If the manual finds an error in the paper, fix the paper too and record it.
- **Winning sources:** IFRS 18 and amended IAS 7/IAS 34/IAS 33 text; then SECP S.R.O. 2444(I)/2025; then ICAP/IFRS Foundation. Firm guidance only to corroborate.
- **When sources are silent:** state the gap, record Saher's judgement, and flag it for the classification policy paper (paper recommendation 2).

## 3. Format

- **Files:** `manual/Saher_IFRS18_Implementation_Manual.md` (later `final/Saher_IFRS18_Implementation_Manual.docx`) and `manual/Saher_IFRS18_Template.xlsx` (copied to `final/`).
- **Length:** 3,000–4,500 words of body text (headings, prose and the glossary). Tables, the checklist table, references and the "could not verify" list are excluded and the count is reported.
- **Structure:** 1 Purpose and how to use; 2 Transition timetable; 3 Classification rules; 4 Line-item mapping; 5 Worked comparative restatement; 6 New disclosures; 7 Cash flow statement changes; 8 Quarterly reporting changes; 9 Controls and sign-off; 10 Implementation checklist; 11 Glossary; 12 Excel template guide; References; Items Claude could not verify.
- **Citations:** inline, same style as the paper, e.g. (IFRS 18.83), (IAS 7.34A). Full reference list.
- **Template:** Arial; blue inputs, black formulas, yellow fill for cells the team fills in; legend sheet; no hardcoded results; zero formula errors after recalculation; built-in check cells.

## 4. Constraints

All rules from brief 1 apply (cite every IFRS 18/IAS 7/SECP/ICAP statement with paragraph or page; primary sources; never invent paragraph numbers or quotations; reference list; grade, improve and commit each round until every area is at least 9.5; strict grading).

**Claude may decide alone:** illustrative allocations needed to demonstrate disclosures (labelled as illustrative), task owners and dates consistent with the paper, template layout.

**Claude must ask the user about:** any change to case facts; any departure from the paper's conclusions; going outside the word range.

## 5. Pass/fail checks

| # | Check |
|---|---|
| M1 | Body word count 3,000–4,500. |
| M2 | All seven required elements present: timetable; line-item mapping; worked restatement and new disclosures; cash flow changes; quarterly changes; checklist and glossary; Excel template. |
| M3 | Every figure that also appears in the paper is identical. |
| M4 | Every Saher P&L line item and every cash flow item named in the case is mapped with a category and a citation. |
| M5 | All citations are in `sources/verified-source-notes.md`. |
| M6 | Template recalculates with zero errors; check cells all show OK; restated totals equal 1,665 / 1,920 / 1,510 / 1,060. |
| M7 | Reference list and "could not verify" list present. |

## 6. Graded areas (what 10/10 means)

| Area | 10/10 means |
|---|---|
| A. Technical accuracy | Every instruction is correct, including transition (C2–C6), interim (C4–C5, IAS 34.16A(m)) and cash flow (IAS 7.18, 33A, 34A). |
| B. Sourcing and citation | Every rule cited to the paragraph; limitations disclosed. |
| C. Completeness and usability | A practitioner can execute every step; mapping covers every line; journals and worked figures can be followed; checklist is actionable with owners and dates. |
| D. Consistency with the paper | No contradictions in figures, judgements, dates or recommendations. |
| E. Template quality | Formula-driven, checked, clearly laid out, reusable for FY2027 and the quarters. |
| F. Clarity | Instructional voice, numbered steps, consistent terms, within length. |

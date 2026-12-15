# Brief 1: Paper for the CFO

## 1. Outcome

A decision-ready briefing paper that tells Saher Distributors Limited's CFO what IFRS 18 changes, when it bites for a 30 June year-end, what Saher's FY2026 numbers would look like under it, what that does to EBITDA, the term-loan covenant and investor messaging, and what the CFO should decide and do next.

"Done well" means a CFO could read it in 15 minutes, trust every technical statement because each one is cited to a paragraph or page, see Saher's own numbers restated and reconciled, and leave with a short list of owned, dated actions.

**Done when:** the paper passes every pass/fail check in section 5 and scores at least 9.5/10 in every graded area in section 6, with grading evidence recorded in `grading/`.

## 2. Context

- **Audience:** the CFO of Saher Distributors Limited (fictional, PSX-listed, head office Karachi, 30 June year-end, quarterly IAS 34 reporting). Technically literate; short of time; cares about covenants, investor messaging and audit risk.
- **Why it matters:** IFRS 18 replaces IAS 1. It changes the face of the profit or loss statement, the starting point and classifications of the cash flow statement, and brings Saher's investor-briefing measures inside the audited financial statements. Saher's comparative year is already running.
- **Work from:** the case facts in the user's screenshots (project message of 15 Dec 2026), and the verified sources in `sources/verified-source-notes.md`.
- **Winning sources (in order):**
  1. The text of IFRS 18 and of IAS 7 / IAS 34 / IAS 33 as amended by IFRS 18 (read in the EU Official Journal copy, Regulation (EU) 2026/338).
  2. SECP S.R.O. 2444(I)/2025 (original), for the legal position in Pakistan.
  3. ICAP and IFRS Foundation publications, for the adoption process.
  4. Firm guidance (EY, KPMG, PwC, Deloitte, BDO) only to corroborate, never to override 1–3.
- **When the sources are silent:** say so explicitly, state the judgement taken and why, and label it as Saher's judgement or an assumption (for example, allocation of depreciation across function lines, the tax rate used for the MPM tax effect, the wording of the loan agreement).

## 3. Format

- **File:** `paper/Saher_IFRS18_CFO_Paper.md` (Markdown), later converted to `final/Saher_IFRS18_CFO_Paper.docx`.
- **Length:** 2,000–3,000 words of body text (headings and prose). Tables, the reference list and the "could not verify" list are excluded from the count, and the count is reported in the grading file.
- **Structure:**
  1. Executive summary (key messages and the decisions asked of the CFO)
  2. Why IFRS 18 replaces IAS 1, and when it is effective
  3. Pakistan adoption status and the SECP notification
  4. What it means for a 30 June year-end
  5. The new statement of profit or loss: categories, subtotals, disclosures
  6. Management-defined performance measures
  7. IAS 7 cash flow changes
  8. Saher restated: profit or loss, EBITDA, loan covenant, investor briefings
  9. Recommendations to the CFO
  10. References
  11. Items Claude could not verify
- **Citations:** inline in brackets, e.g. (IFRS 18.69), (IAS 7.34A), (S.R.O. 2444(I)/2025, p. 1), (ICAP 2025, pp. 162–163). Full reference list at the end.

## 4. Constraints

**Rules (from the user):**
- Cite every factual statement about IFRS 18, IAS 7, SECP and ICAP with paragraph or page numbers.
- Prefer primary sources: IFRS Foundation/IASB, SECP, ICAP. Use the actual S.R.O. 2444(I)/2025; it was obtained.
- Never invent paragraph numbers, references or quotations. Only paragraphs listed in `sources/verified-source-notes.md` may be cited.
- Complete reference list at the end.
- Grade each draft out of 10 per graded area, with evidence; improve; repeat over several rounds until every area is at least 9.5; be strict.
- Commit each round to GitHub with a meaningful message.

**Claude may decide alone:** structure and wording; illustrative allocations needed to show disclosures (clearly labelled as illustrative); which judgements to recommend, provided each is reasoned and cited.

**Claude must ask the user about:** changing any case fact; going outside the word range; any statement about the loan agreement beyond what the case says; anything the sources contradict.

## 5. Pass/fail checks

| # | Check |
|---|---|
| P1 | Body word count is 2,000–3,000. |
| P2 | All seven required topics have their own section. |
| P3 | Restated profit or loss ties: operating profit 1,665; profit before financing and income taxes 1,920; profit before tax 1,510; profit 1,060. Every reclassified line reconciles to the IAS 1 figure. |
| P4 | EBITDA, covenant ratio and Adjusted PAT figures are arithmetically correct and show their workings. |
| P5 | Every IFRS 18 / IAS 7 / IAS 34 / SECP / ICAP statement carries a citation, and every cited paragraph appears in `sources/verified-source-notes.md`. |
| P6 | Reference list present and complete; "could not verify" list present. |
| P7 | No direct quotation longer than 15 words; no invented quotations. |

## 6. Graded areas (what 10/10 means)

| Area | 10/10 means |
|---|---|
| A. Technical accuracy | Every statement of the requirements is correct and precise, including exceptions that matter for Saher (main business activity, lease interest, FX, associate, para 118(b) exemption, C3–C5 transition). No overstatement. |
| B. Sourcing and citation | Every factual claim is cited to the exact paragraph/page; primary sources used; limitations of access disclosed honestly. |
| C. Application to Saher | Every Saher line is classified with a reason and a citation; numbers tie; judgements and assumptions are visible; timeline uses Saher's real dates. |
| D. Commercial insight | Explains clearly what changes for EBITDA, covenant headroom and investor briefings, quantifies it, and identifies the real risks (covenant definitions, audited MPMs, comparability with past briefings). |
| E. Recommendations | Specific, prioritised, owned and dated; each follows from the analysis; includes what the CFO must decide. |
| F. Clarity for the CFO | Leads with the answer; plain English; tables where they help; no padding; within length. |

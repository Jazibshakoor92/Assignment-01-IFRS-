# Brief 3: Audit Committee presentation

## 1. Outcome

A 12–18 slide PowerPoint deck for a 20-minute Audit Committee item that tells the Committee what IFRS 18 changes and when, what it does to Saher's reported results, which decisions the Committee is asked to take, and the key risks and next steps. The Committee should leave having taken, or scheduled, each decision.

"Done well" means each slide carries one message, the numbers are visible and identical to the paper and manual, decisions are framed as clear asks, sources sit on the slides that make technical claims, and the speaker notes let a presenter deliver it in about 20 minutes.

**Done when:** the deck passes every check in section 5 and scores at least 9.5/10 in every graded area in section 6, with grading evidence in `grading/`.

## 2. Context

- **Audience:** Saher's Audit Committee (non-executive directors, financially literate, oversight role), with the CFO presenting and the external auditor possibly present.
- **Why it matters:** the Committee oversees financial reporting, judgements, alternative performance measures and auditor scope; IFRS 18 touches all four, and the comparative year is already running.
- **Must agree with:** `paper/Saher_IFRS18_CFO_Paper.md` (v3) and `manual/Saher_IFRS18_Implementation_Manual.md` (v3): same figures, classifications, dates, owners and recommendations.
- **Winning sources:** IFRS 18 and amended IAS 7/IAS 34 text; SECP S.R.O. 2444(I)/2025; ICAP/IFRS Foundation. When silent: say so on the slide or in the notes and label the judgement.

## 3. Format

- **File:** `deck/Saher_IFRS18_Audit_Committee.pptx`, built by `deck/build_deck.js`; copy to `final/`.
- **Length:** 12–18 slides; about 20 minutes of speaker notes (roughly 2,200–2,800 words of notes in total, about 75–90 seconds per content slide).
- **Structure:** title; key messages; (A) what is changing and when; (B) impact on Saher's results; (C) decisions required; (D) key risks and next steps; sources and limitations.
- **Citations:** a short source line on every slide that makes a technical or regulatory claim, e.g. "Source: IFRS 18.47, 69; S.R.O. 2444(I)/2025". Full references live in the paper and manual; the last slide lists the sources and what could not be verified.
- **Design:** consistent theme and layouts; native charts and tables; no text overflow; body text at least 14pt (captions 10pt minimum).

## 4. Constraints

All rules from brief 1 apply (cite with paragraph or page; primary sources; never invent references or quotations; grade, improve and commit each round until all areas are at least 9.5; strict grading).

**Claude may decide alone:** slide design, order and wording; how to frame the decisions, provided they match the paper's recommendations.

**Claude must ask the user about:** any change to the case facts or to the paper's conclusions; going outside 12–18 slides.

## 5. Pass/fail checks

| # | Check |
|---|---|
| D1 | 12–18 slides. |
| D2 | The four required topics each have at least one slide. |
| D3 | Every number matches the paper and manual. |
| D4 | Every slide with a technical or regulatory claim has a source line; every cited paragraph is in `sources/verified-source-notes.md`. |
| D5 | `validate.py` passes; no text overflow or overlap in the rendered slides. |
| D6 | Speaker notes on every slide; total notes 2,200–2,800 words. |
| D7 | Decisions slide lists specific asks that match the paper's recommendations. |

## 6. Graded areas (what 10/10 means)

| Area | 10/10 means |
|---|---|
| A. Accuracy and consistency | Every statement and figure is right and identical to the paper and manual. |
| B. Sourcing on slides | Short, correct source lines wherever needed; limitations slide honest. |
| C. Audience fit | Pitched at oversight: judgements, risks, assurance and decisions, not bookkeeping detail. |
| D. Decision clarity | Each ask is explicit, owned, dated and traceable to the analysis. |
| E. Visual design | One message per slide, visual element on each, consistent layouts, readable, no defects. |
| F. Delivery | Notes support a 20-minute talk with a clear storyline and timings. |

# Audit Committee deck: grading round 1 (draft v1)

Graded against `briefs/03-deck-brief.md`. Rendered with LibreOffice and inspected slide by slide.

## Pass/fail checks

| # | Check | Result | Evidence |
|---|---|---|---|
| D1 | 12–18 slides | Pass | 16 |
| D2 | Four required topics | Pass | A: slides 3–6; B: 7–12; C: 13; D: 14–15 |
| D3 | Numbers match paper and manual | Pass | 1,845→1,665; 2,145→1,965; 5.23x→4.79x; 505→325; 536→491; 3.66x; +220/+175/(395); 1,038.7 |
| D4 | Source lines; citations verified | Pass | Source line on every content slide; `check_doc.py` on extracted text: 41 citations, all verified |
| D5 | validate.py passes; no overflow/overlap | **Fail** | validate.py passes, but on slides 2, 3, 6, 7, 8, 9, 10 and 11 the title wraps to two lines and runs into the cards or table below it |
| D6 | Notes on every slide; 2,200–2,800 words | Pass | 2,369 words |
| D7 | Decisions match paper | Pass | Map to paper recommendations 1, 3, 4, 2, 5, 8 |

## Graded areas

| Area | Score | Evidence | What stops it being 10 |
|---|---:|---|---|
| A. Accuracy and consistency | 9.0 | All figures and dates agree with paper v3 and manual v3. | Slide 13 is titled "Five decisions requested today", but decision 4 is for the next meeting and decision 5 partly for June 2027; the title overstates what is decided today. |
| B. Sourcing on slides | 9.5 | Every technical slide carries a paragraph-level source line; limitations slide honest. | None material. |
| C. Audience fit | 9.0 | Focus on judgements, covenant, MPM oversight and decisions. | Slide 7 table is accountant-level detail for a Committee; acceptable as the single "numbers" slide but its title should carry the message. |
| D. Decision clarity | 8.5 | Five asks with timing. | "Set MPM oversight" is vague as a decision label; the "today" framing is inaccurate (see A); it is not clear which asks are approvals and which are endorsements. |
| E. Visual design | 7.5 | Consistent theme, icon motif, native charts and tables. | Title collisions on eight slides (D5 fail); titles centred while body is left-aligned; slides 2 and 16 have large empty areas inside cards. |
| F. Delivery | 8.5 | Notes give a clear storyline with timings. | Timings in the notes add up to about 21.5 minutes, over the 20-minute slot, with no time left for questions. |

**D5 fails; lowest area 7.5. Improve.**

## Improvement plan for v2

1. Left-align titles and shorten every title to one line; re-render and check every slide.
2. Tighten cards on slides 2 and 16.
3. Retitle slide 13 "Five decisions for the Committee"; label each ask as Endorse / Support / Approve / Agree, with a specific date; rename decision 5 "Agree MPM oversight arrangements".
4. Trim notes to a 17–18 minute talk, leaving 2–3 minutes for questions.

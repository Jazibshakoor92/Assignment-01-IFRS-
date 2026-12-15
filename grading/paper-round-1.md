# CFO paper: grading round 1 (draft v1)

Graded against `briefs/01-paper-brief.md`. Scores are deliberately strict: a 10 means a demanding technical reviewer would find nothing to change.

## Pass/fail checks

| # | Check | Result | Evidence |
|---|---|---|---|
| P1 | 2,000–3,000 body words | Pass | `tools/check_doc.py`: 2,162 |
| P2 | Seven required topics each have a section | Pass | Sections 2, 3, 4, 5–6, 7, 8, 9 |
| P3 | Restated P&L ties | Pass | 1,665 / 1,920 / 1,510 / 1,060; reclass column nets to zero below PBT |
| P4 | EBITDA, covenant, Adjusted PAT arithmetic | Pass | 2,145/410 = 5.23x; 1,965/410 = 4.79x; 1,060 − 30 + 8.7 = 1,038.7 |
| P5 | Every cited paragraph is verified | Pass | checker: all 49 citations found in source notes (after adding 72 and IAS 33.74F, both read during research) |
| P6 | Reference list and could-not-verify list | Pass | Both present |
| P7 | No quotation over 15 words | Pass | Only quotation is the S.R.O. effective-date phrase (11 words) |

## Graded areas

| Area | Score | Evidence for the score | What stops it being 10 |
|---|---:|---|---|
| A. Technical accuracy | 8.5 | Categories, subtotals, lease interest (B54(c)), FX (B65), associate (53(a)), C3–C5 all correct. | (1) The 118(b) exemption covers operating profit before depreciation, amortisation **and IAS 36 impairments**; the paper says EBITDA needs no MPM note without warning that the definition must also add back any IAS 36 impairments, or it stops qualifying. (2) "The previous choice under IAS 7 is removed" is uncited (IAS 7.33 and 34 were deleted). (3) WPPF/WWF placed in operating with only "52" as reason; the real point is that they are not IAS 12 income taxes, so they cannot go in the income taxes category (IFRS 18.67). |
| B. Sourcing and citation | 8.5 | Every IFRS paragraph verified; S.R.O. read in original; access limits disclosed. | (1) The claim that ICAP's adoption-status page is out of date is not referenced. (2) The sentence about policy rates moving finance costs by more than 20% a year is an unsupported factual claim. (3) Section 2 cites IFRS 18 "Appendix D" generally; the specific amending paragraphs (IAS 7.64, IAS 33.74F) are better. |
| C. Application to Saher | 8.5 | Every line classified with a basis; numbers tie; real dates used. | (1) Judgements on scrap sales (revenue vs other operating income) and WWF (levy vs income tax) are made silently. (2) The cash flow section does not show how Saher's indirect-method reconciliation changes when it starts from operating profit (which add-backs disappear, which remain, e.g. the vehicle gain under IAS 7.18(b)(iii)). (3) No illustrative view of the para 83 note. |
| D. Commercial insight | 8.0 | EBITDA and covenant effects quantified with headroom on both bases. | (1) Misses that Adjusted PAT strips out a vehicle disposal gain that recurs every year for a distributor with a fleet; IFRS 18.123 requires a description that does not mislead, so the label and rationale are at risk. (2) Unsupported policy-rate claim. (3) No mention that covenant tests are likely quarterly, so the first affected test may be September 2027, not June 2028. (4) Does not tell the CFO how to present the EBITDA bridge to investors in numbers. |
| E. Recommendations | 9.0 | Owned, dated, sequenced; follow from analysis. | Recommendation 4 does not say which outcome Saher should seek from the lender (amend the definition vs frozen GAAP) and why. Recommendation 1 asserts "the benefit is small" without reasoning. |
| F. Clarity for the CFO | 8.5 | Leads with answer; tables carry the numbers. | Executive summary is dense (five long bullets plus five decisions); section 3 and 6 paragraphs are long; some sentences carry two ideas. |

**Lowest score: 8.0. Target not met. Improve.**

## Improvement plan for draft v2

1. Add the IAS 36 impairment condition to the EBITDA/118(b) analysis.
2. Cite deletion of IAS 7.33–34; give the WPPF/WWF reasoning (not IAS 12 income tax, IFRS 18.67) and the scrap-sales judgement.
3. Remove the policy-rate claim; reference the ICAP status page.
4. Add an indirect-method bridge showing which reconciling items disappear.
5. Add the recurring-gain point on Adjusted PAT and the quarterly covenant-testing point.
6. Make recommendation 4 specific (seek an amendment that defines EBITDA on the IFRS 18 basis with a reset threshold, or a frozen-GAAP clause, with a reasoned preference).
7. Tighten the executive summary and long paragraphs.

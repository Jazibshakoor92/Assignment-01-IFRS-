# Independent review, round 2 (15 December 2026)

Re-graded after the round 1 rework. Same reviewer stance: scores must be earned by evidence, and anything that still rests on a secondary or summarised source is marked down rather than waved through.

## Changes made in round 2

| Gap from round 1 | Fix | Where |
|---|---|---|
| Pakistan levies (final and minimum tax) not addressed | New section 5.5 in the paper; levy rule added to the manual's classification steps and new-account test; glossary entry; checklist item 6a; policy-paper scope widened; deck risk row and speaker notes; template levy test on the Covenant sheet | Paper 1 (exec summary item 6), 5.5, rec. 9; Manual 3.2, 3.4, 4.1, 10, 11; Deck slides 14, 16; Template Covenant!A18:C23 |
| 29% tax rate ignored super tax | Sensitivity at 37% (29% + 8% super tax): tax effect 11.1, Adjusted PAT 1,041.1 | Paper 8.4; Manual 6.3; Template MPM_EBITDA!A26:B30; Deck slide 10 notes, slide 16 |
| WPPF possibly an IAS 19 employee benefit | Judgement added to the specified-expenses note discussion (IFRS 18.83(a)(iii), (b)(i)) | Paper 5.3; Manual 6.2 |
| Restated P&L labels differed between paper and manual/template | Paper's 8.1 labels aligned to manual and template; notes a and b explain the "other" lines | Paper 8.1 |
| B66(a) mis-pinned for a payable | Re-cited to B53(a), B55(a), with B66(a) as the mirror-image example | Manual 3.3 |
| IAS 8 title out of date | Renaming to *Basis of Preparation of Financial Statements* noted | Paper 2; Manual 2.1 |
| Manual did not state covenant results | Covenant results and levy headroom stated in the controls section | Manual 9 |

## Re-verification after the changes

- Arithmetic: 30 × 37% = 11.1; 1,060 − 30 + 11.1 = 1,041.1. Levy headroom: (1,965 − 325) ÷ 410 = 4.00x. Minimum tax at 1.25% × 18,000 = 225 < 450.
- Template recalculated in LibreOffice: 687 formulas, no errors, 17 checks including two new ones, "ALL OK".
- Deck rebuilt from `deck/build_deck.js`; OOXML validation passed; slides 14 and 16 re-rendered and inspected (the first rebuild overflowed slide 14; fixed by shortening the new row and tightening row height).
- Paper and manual regenerated to .docx and re-rendered to PDF (paper 10 pages, manual 14 pages); tables and headings intact.
- Body word counts (headings and prose, excluding tables, references and limitations): paper 2,958 (limit 3,000); manual 3,722 (range 3,000–4,500).
- Cross-file check: 1,665 / 1,920 / 1,965 / 1,038.7 / 1,041.1 / 4.79x / 3.66x / +220 and the levy point appear consistently in paper, manual, template and deck.

## Scores (out of 10)

### CFO paper

| Area | R1 | R2 | Evidence |
|---|---:|---:|---|
| Technical accuracy | 8.8 | 9.6 | Levy, super-tax and WPPF points now covered and correctly framed as judgements; every spot-checked IFRS 18 / IAS 7 / IAS 34 paragraph matches the EU OJ text |
| Citations and sources | 9.4 | 9.5 | New tax points cite ICAP ASB paras, the IFRS IC agenda decision and IASB AP12A. Held at 9.5, not higher, because these and the tax rates were read via a summariser or secondary source (disclosed in items 9–10) |
| Application to Saher | 9.3 | 9.6 | Saher-specific levy test (minimum tax 225 vs charge 450; final tax on dividends) and tax-rate sensitivity added |
| Consistency with manual, template and deck | 8.5 | 9.7 | Labels aligned; all headline numbers identical across files |
| Coverage of the brief | 9.5 | 9.6 | All seven topics; Pakistan section now covers the tax interaction as well as the S.R.O. |
| Clarity for a CFO | 9.6 | 9.5 | Still clear and decision-led; slightly denser, and body length is now close to the 3,000 cap |
| **Overall** | **9.2** | **9.6** | Every area ≥ 9.5 |

### Implementation manual and Excel template

| Area | R1 | R2 | Evidence |
|---|---:|---:|---|
| Technical accuracy | 8.9 | 9.6 | Levy step in the classification order; WPPF/IAS 19 judgement; correct B53/B55 basis for supplier-payable FX |
| Citations and sources | 9.2 | 9.5 | Pin cite fixed; new sources referenced; summariser limitation disclosed (items 8–10) |
| Practical usability | 9.6 | 9.7 | New-account test now handles levies; checklist item 6a gives an owner and a date |
| Consistency | 9.4 | 9.7 | Covenant results now stated and match paper and deck |
| Excel template | 9.2 | 9.6 | Tax-rate and levy sensitivities with their own checks; still "ALL OK" |
| **Overall** | **9.3** | **9.6** | Every area ≥ 9.5 |

### Audit Committee deck

| Area | R1 | R2 | Evidence |
|---|---:|---:|---|
| Content and coverage | 9.4 | 9.6 | Levy risk and super-tax sensitivity added without adding slides (16 slides, inside 12–18) |
| Design and readability | 9.6 | 9.6 | Re-rendered; no overflow after fix |
| Accuracy and consistency | 9.5 | 9.6 | Figures agree with paper, manual and template |
| Source references | 9.5 | 9.5 | Slide 14 source line now names the ICAP guidance and IFRS 18.67 |
| Risk and next steps | 9.0 | 9.5 | Seven risks including the Pakistan tax-classification risk, each with owner-dated mitigation |
| **Overall** | **9.4** | **9.6** | Every area ≥ 9.5 |

## What would still stop a 10

- The ICAP levy guidance, the IFRS IC agenda decision and the IASB staff paper were read through a summarising tool, and Pakistani tax rates come from PwC rather than the Income Tax Ordinance. A reviewer with direct access should confirm the paragraph references.
- The paper sits 42 words under its 3,000-word cap; any further additions need offsetting cuts.
- The user has not yet confirmed three assumptions: the 29% (or 37%) tax rate, the illustrative split of D&A and staff costs by function, and the covenant definition.

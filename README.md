# Assignment-01 (IFRS): IAS 1 to IFRS 18 at Saher Distributors Limited

Three deliverables on the move from IAS 1 to IFRS 18, built around Saher Distributors Limited (fictional, PSX-listed, 30 June year-end).

| Folder | Contents |
|---|---|
| `briefs/` | Four-part brief for each deliverable (outcome, context, format, constraints, pass/fail checks, graded areas) |
| `sources/` | Verified source notes: what was read, where, and paragraph numbers relied on |
| `paper/` | CFO paper (Markdown working draft) |
| `manual/` | Finance-team implementation manual (Markdown) and Excel template |
| `deck/` | Audit Committee deck build script and .pptx |
| `grading/` | Grading and improvement record for each round |
| `final/` | Final .docx and .pptx files |

## Final deliverables

- `final/Saher_IFRS18_CFO_Paper.docx` — CFO paper (2,958 body words)
- `final/Saher_IFRS18_Implementation_Manual.docx` — finance-team manual (3,722 body words)
- `final/Saher_IFRS18_Template.xlsx` — restatement template (formula-driven, built-in checks)
- `final/Saher_IFRS18_Audit_Committee.pptx` — 16-slide Audit Committee deck with speaker notes
- `final/MEL FS- 2026 (IFRS 18).xlsx` — Master Enterprises (Private) Limited, 2026 financial statements: pro forma IFRS 18 statements and IAS 1 to IFRS 18 reconciliation (separate from the Saher case)

Independent review: `grading/independent-review-round-1.md`, `grading/independent-review-round-2.md`.

Grading history: `grading/paper-round-*.md`, `grading/manual-round-*.md`, `grading/deck-round-*.md`, `grading/final-format-check.md`.

Rebuild: `python3 tools/md_to_docx.py <md> <docx>`; `python3 tools/build_template.py`; `node deck/build_deck.js` (needs pptxgenjs, react-icons, react, react-dom, sharp and `PPTX_SKILL` pointing at the pptx skill's `apply_theme.js` folder).

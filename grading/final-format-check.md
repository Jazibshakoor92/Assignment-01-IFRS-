# Final files: format and content check (15 December 2026)

| File | How checked | Result |
|---|---|---|
| `final/Saher_IFRS18_CFO_Paper.docx` | Converted from paper v3 with `tools/md_to_docx.py` (pandoc + python-docx styling); opened in LibreOffice, exported to PDF and every page inspected | 8 pages. All 21 headings and 8 tables carried over; word count within 1% of the Markdown (differences are Markdown symbols); key figures 1,665 / 1,920 / 1,510 / 1,060 / 1,965 / 4.79x / 1,038.7 present; tables have shaded header rows, borders, right-aligned numbers and no broken numbers after column-width fix |
| `final/Saher_IFRS18_Implementation_Manual.docx` | Same process from manual v3 | 13 pages. All 42 headings and 17 tables carried over; checklist tick boxes preserved; mapping and reconciliation tables readable after column-width fix (first conversion wrapped "18,000" and "Operating" mid-word; fixed by setting minimum column widths from the longest word) |
| `final/Saher_IFRS18_Template.xlsx` | Recalculated in LibreOffice | 678 formulas, 0 errors; Checks sheet "ALL OK" |
| `final/Saher_IFRS18_Audit_Committee.pptx` | `validate.py`; rendered every slide to images and inspected | 16 slides; validation passed; no overflow or overlap; speaker notes on every slide |

Recommended last step for the user: open each file once in Microsoft Word, Excel and PowerPoint, because the checks above used LibreOffice, whose font metrics can differ slightly.

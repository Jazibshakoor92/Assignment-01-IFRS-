"""Build manual/Saher_IFRS18_Template.xlsx (formula-driven IFRS 18 restatement template)."""
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.comments import Comment
from openpyxl.formatting.rule import CellIsRule
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "manual" / "Saher_IFRS18_Template.xlsx"

F = "Arial"
BLUE = Font(name=F, color="0000FF")
BLACK = Font(name=F)
GREEN = Font(name=F, color="008000")
BOLD = Font(name=F, bold=True)
TITLE = Font(name=F, bold=True, size=14)
HDR = Font(name=F, bold=True, color="FFFFFF")
HDR_FILL = PatternFill("solid", fgColor="1F4E79")
YELLOW = PatternFill("solid", fgColor="FFFF00")
GREY = PatternFill("solid", fgColor="F2F2F2")
NUM = '#,##0;(#,##0);"-"'
NUM1 = '#,##0.0;(#,##0.0);"-"'
PCT = '0.0%;(0.0%);"-"'
MULT = '0.00"x"'
thin = Side(style="thin", color="BFBFBF")
TOP = Border(top=Side(style="thin", color="000000"))

wb = Workbook()


def header(ws, row, labels, widths=None):
    for i, lab in enumerate(labels, start=1):
        c = ws.cell(row=row, column=i, value=lab)
        c.font = HDR
        c.fill = HDR_FILL
        c.alignment = Alignment(wrap_text=True, vertical="center")
    if widths:
        for i, w in enumerate(widths, start=1):
            ws.column_dimensions[chr(64 + i)].width = w


def title(ws, text, sub=None):
    ws["A1"] = text
    ws["A1"].font = TITLE
    if sub:
        ws["A2"] = sub
        ws["A2"].font = Font(name=F, italic=True, color="595959")


def default_font(ws):
    for row in ws.iter_rows():
        for c in row:
            if c.font is None or c.font.name != F:
                c.font = Font(name=F, bold=c.font.bold if c.font else False,
                              color=c.font.color if c.font else None,
                              italic=c.font.italic if c.font else False)


# ---------------------------------------------------------------- Legend
ws = wb.active
ws.title = "Legend"
title(ws, "Saher Distributors Limited: IFRS 18 restatement template",
      "Companion to the IFRS 18 Implementation Manual, v1.0, 15 December 2026. Rs million.")
rows = [
    ("Colour key", None),
    ("Blue text", "Hard-coded input (case facts or ledger data)"),
    ("Yellow fill", "Cell the finance team fills in or confirms"),
    ("Black text", "Formula: do not overwrite"),
    ("Green text", "Link from another sheet"),
    ("", None),
    ("How to use", None),
    ("1", "Mapping: confirm the category and IFRS 18 line for every component (drop-down for category)."),
    ("2", "Input_IAS1: enter IAS 1 amounts by component for each period (FY2026 is the worked example)."),
    ("3", "Restatement: choose the period in C4; read the IFRS 18 statement and the C3/C5 reconciliation."),
    ("4", "Quarterly: IFRS 18 statement for every period side by side, for the IFRS 18.C5 reconciliations."),
    ("5", "Specified_Expenses, MPM_EBITDA, Covenant, Cash_Flow: complete the yellow cells."),
    ("6", "Checks: every row must read OK before the numbers are used."),
    ("", None),
    ("Sign convention", "Income positive, expenses negative, as presented in profit or loss."),
    ("Source of FY2026 inputs", "Case facts supplied by the user (Saher screenshots, 15 Dec 2026)."),
]
r = 4
for a, b in rows:
    ws.cell(row=r, column=1, value=a).font = BOLD if b is None else BLACK
    if b:
        ws.cell(row=r, column=2, value=b).font = BLACK
    r += 1
ws["A5"].font = BLUE
ws["A6"].fill = YELLOW
ws["A8"].font = GREEN
ws.column_dimensions["A"].width = 24
ws.column_dimensions["B"].width = 100

# ---------------------------------------------------------------- Mapping
COMPONENTS = [
    # component, IAS 1 line, IFRS 18 line, category, basis
    ("Sales of goods", "Revenue", "Revenue", "Operating", "IFRS 18.52"),
    ("Cost of goods sold, freight-in, warehouse, write-downs", "Cost of sales", "Cost of sales", "Operating", "IFRS 18.82(a)"),
    ("Delivery fleet, sales staff, vehicle depreciation", "Distribution costs", "Distribution costs", "Operating", "IFRS 18.78, 81"),
    ("Head office staff, rent, IT, software amortisation", "Administrative expenses", "Administrative expenses", "Operating", "IFRS 18.78, 81"),
    ("Scrap sales", "Other income", "Other operating income", "Operating", "IFRS 18.52, B25-B26 (judgement)"),
    ("Gain on disposal of delivery vehicles", "Other income", "Other operating income", "Operating", "IFRS 18.B48"),
    ("Profit on bank deposits and T-bills", "Other income", "Interest income (effective interest method)", "Investing", "IFRS 18.53(b)-(c), 75(b)(i)"),
    ("Dividends from listed shares", "Other income", "Dividend income", "Investing", "IFRS 18.53(c), B46(a)"),
    ("WPPF and WWF", "Other expenses", "WPPF and WWF", "Operating", "IFRS 18.52, 67 (judgement: not IAS 12)"),
    ("Exchange loss on foreign supplier payable", "Other expenses", "Other operating expenses", "Operating", "IFRS 18.B65"),
    ("Interest on running finance and term loan", "Finance costs", "Interest on borrowings", "Financing", "IFRS 18.60, B52(a)"),
    ("Interest on lease liabilities", "Finance costs", "Interest on lease liabilities", "Financing", "IFRS 18.61(a), B54(c)"),
    ("Share of profit of associate (30%, equity method)", "Share of profit of associate", "Share of profit of associate", "Investing", "IFRS 18.53(a), 75(a)(iii)"),
    ("Current and deferred tax", "Income tax expense", "Income tax expense", "Income taxes", "IFRS 18.67"),
]
N = len(COMPONENTS)
FIRST = 5
LAST = FIRST + N - 1 + 6  # six spare rows for new components

ws = wb.create_sheet("Mapping")
title(ws, "Mapping: component to IAS 1 line, IFRS 18 line and category",
      "Category drop-down. Add new components in the spare yellow rows.")
header(ws, 4, ["#", "Component", "IAS 1 line item", "IFRS 18 line item", "IFRS 18 category", "Basis"],
       [5, 48, 28, 40, 16, 36])
for i, comp in enumerate(COMPONENTS):
    rr = FIRST + i
    ws.cell(row=rr, column=1, value=i + 1).font = BLACK
    for j, v in enumerate(comp, start=2):
        c = ws.cell(row=rr, column=j, value=v)
        c.font = BLUE
for rr in range(FIRST + N, LAST + 1):
    ws.cell(row=rr, column=1, value=rr - FIRST + 1).font = BLACK
    for j in range(2, 7):
        ws.cell(row=rr, column=j).fill = YELLOW
dv = DataValidation(type="list", formula1='"Operating,Investing,Financing,Income taxes,Discontinued operations"',
                    allow_blank=True)
ws.add_data_validation(dv)
dv.add(f"E{FIRST}:E{LAST}")
for rr in range(FIRST, LAST + 1):
    ws.cell(row=rr, column=5).fill = YELLOW
ws.freeze_panes = "A5"

# ---------------------------------------------------------------- Input_IAS1
PERIODS = ["FY2026", "FY2027", "Q1 FY2027", "Q2 FY2027", "H1 FY2027", "Q3 FY2027", "9M FY2027"]
ws = wb.create_sheet("Input_IAS1")
title(ws, "Input: IAS 1 amounts by component (Rs million)",
      "FY2026 = case facts (worked example). Other periods: enter as previously published under IAS 1.")
header(ws, 4, ["#", "Component", "IAS 1 line item"] + PERIODS, [5, 48, 28] + [12] * len(PERIODS))
FY26 = [18000, -14400, -1350, -620, 100, 30, 140, 40, -70, -25, -350, -60, 75, -450]
for i in range(LAST - FIRST + 1):
    rr = FIRST + i
    ws.cell(row=rr, column=1, value=i + 1).font = BLACK
    ws.cell(row=rr, column=2, value=f"=IF(Mapping!B{rr}=\"\",\"\",Mapping!B{rr})").font = GREEN
    ws.cell(row=rr, column=3, value=f"=IF(Mapping!C{rr}=\"\",\"\",Mapping!C{rr})").font = GREEN
    for p in range(len(PERIODS)):
        c = ws.cell(row=rr, column=4 + p)
        c.number_format = NUM
        if p == 0 and i < N:
            c.value = FY26[i]
            c.font = BLUE
        else:
            c.fill = YELLOW
            c.font = BLUE
TOT = LAST + 2
ws.cell(row=TOT, column=2, value="Published IAS 1 totals (for checks)").font = BOLD
pub = [("Operating profit (as published)", 1845), ("Profit before taxation (as published)", 1510),
       ("Profit for the period (as published)", 1060)]
for k, (lab, v) in enumerate(pub):
    rr = TOT + 1 + k
    ws.cell(row=rr, column=2, value=lab).font = BLACK
    for p in range(len(PERIODS)):
        c = ws.cell(row=rr, column=4 + p)
        c.number_format = NUM
        c.font = BLUE
        if p == 0:
            c.value = v
        else:
            c.fill = YELLOW
ws.cell(row=TOT + 5, column=2, value="Source: FY2026 amounts are case facts supplied by the user; Saher's IAS 1 statement of profit or loss for the year ended 30 June 2026.").font = Font(name=F, italic=True)
ws.freeze_panes = "D5"
PUB_OP, PUB_PBT, PUB_PROFIT = TOT + 1, TOT + 2, TOT + 3

# ---------------------------------------------------------------- Restatement
ws = wb.create_sheet("Restatement")
title(ws, "Restatement: IAS 1 to IFRS 18 reconciliation (IFRS 18.C3 annual / C5 interim)",
      "Choose the period in C4. Reclassification column must total nil.")
ws["B4"] = "Period"
ws["B4"].font = BOLD
ws["C4"] = "FY2026"
ws["C4"].fill = YELLOW
ws["C4"].font = BLUE
pdv = DataValidation(type="list", formula1='"' + ",".join(PERIODS) + '"')
ws.add_data_validation(pdv)
pdv.add("C4")
ws["D4"] = '=MATCH(C4,Input_IAS1!$D$4:$J$4,0)'
ws["D4"].font = BLACK
ws["E4"] = "<- column index of period"
ws["E4"].font = Font(name=F, italic=True, color="808080")
header(ws, 6, ["", "Line item", "IAS 1", "Reclassification", "IFRS 18", "IFRS 18 category"], [3, 52, 14, 16, 14, 18])

AMT = f"INDEX(Input_IAS1!$D${FIRST}:$J${LAST},0,$D$4)"
LINES = [
    ("Revenue", "Operating"), ("Cost of sales", "Operating"), ("GP", None),
    ("Distribution costs", "Operating"), ("Administrative expenses", "Operating"),
    ("Other income", "(IAS 1 only)"), ("Other operating income", "Operating"),
    ("Other expenses", "(IAS 1 only)"), ("WPPF and WWF", "Operating"), ("Other operating expenses", "Operating"),
    ("OP", None),
    ("Interest income (effective interest method)", "Investing"), ("Dividend income", "Investing"),
    ("Share of profit of associate", "Investing"),
    ("PBFIT", None),
    ("Finance costs", "(IAS 1 only)"), ("Interest on borrowings", "Financing"),
    ("Interest on lease liabilities", "Financing"),
    ("PBT", None),
    ("Income tax expense", "Income taxes"),
    ("PROFIT", None),
]
pos = {}
r = 7
for lab, cat in LINES:
    pos[lab] = r
    r += 1


def sumifs_ias1(label):
    return f'SUMIFS({AMT},Mapping!$C${FIRST}:$C${LAST},"{label}")'


def sumifs_ifrs(label):
    return f'SUMIFS({AMT},Mapping!$D${FIRST}:$D${LAST},"{label}")'


for lab, cat in LINES:
    rr = pos[lab]
    if lab == "GP":
        ws.cell(row=rr, column=2, value="Gross profit").font = BOLD
        for col in "CE":
            ws[f"{col}{rr}"] = f"={col}{pos['Revenue']}+{col}{pos['Cost of sales']}"
    elif lab == "OP":
        ws.cell(row=rr, column=2, value="Operating profit").font = BOLD
        for col in "CE":
            ws[f"{col}{rr}"] = f"=SUM({col}{pos['Revenue']}:{col}{pos['Cost of sales']})+SUM({col}{pos['Distribution costs']}:{col}{pos['Other operating expenses']})"
    elif lab == "PBFIT":
        ws.cell(row=rr, column=2, value="Profit before financing and income taxes").font = BOLD
        ws[f"C{rr}"] = None
        ws[f"E{rr}"] = f"=E{pos['OP']}+SUM(E{pos['Interest income (effective interest method)']}:E{pos['Share of profit of associate']})"
    elif lab == "PBT":
        ws.cell(row=rr, column=2, value="Profit before taxation").font = BOLD
        ws[f"C{rr}"] = f"=C{pos['OP']}+SUM(C{pos['Interest income (effective interest method)']}:C{pos['Share of profit of associate']})+SUM(C{pos['Finance costs']}:C{pos['Interest on lease liabilities']})"
        ws[f"E{rr}"] = f"=E{pos['PBFIT']}+SUM(E{pos['Finance costs']}:E{pos['Interest on lease liabilities']})"
    elif lab == "PROFIT":
        ws.cell(row=rr, column=2, value="Profit for the period").font = BOLD
        for col in "CE":
            ws[f"{col}{rr}"] = f"={col}{pos['PBT']}+{col}{pos['Income tax expense']}"
    else:
        ws.cell(row=rr, column=2, value=lab).font = BLACK
        ws[f"C{rr}"] = "=" + sumifs_ias1(lab)
        ws[f"E{rr}"] = "=" + sumifs_ifrs(lab)
        ws.cell(row=rr, column=6, value=cat).font = BLACK
    if lab not in ("PBFIT",):
        ws[f"D{rr}"] = f"=E{rr}-C{rr}"
    for col in "CDE":
        ws[f"{col}{rr}"].number_format = NUM
        if lab in ("GP", "OP", "PBFIT", "PBT", "PROFIT"):
            ws[f"{col}{rr}"].font = BOLD
            ws[f"{col}{rr}"].border = TOP
end = r
ws.cell(row=end + 1, column=2, value="Total of reclassification column (lines only, must be nil)").font = BOLD
line_rows = [pos[l] for l, c in LINES if c is not None]
ws[f"D{end + 1}"] = "=" + "+".join(f"D{x}" for x in line_rows)
ws[f"D{end + 1}"].number_format = NUM
ws.cell(row=end + 2, column=2, value="Operating profit by category (independent check)").font = BLACK
ws[f"E{end + 2}"] = f'=SUMIFS({AMT},Mapping!$E${FIRST}:$E${LAST},"Operating")'
ws[f"E{end + 2}"].number_format = NUM
ws.cell(row=end + 3, column=2, value="Investing category total").font = BLACK
ws[f"E{end + 3}"] = f'=SUMIFS({AMT},Mapping!$E${FIRST}:$E${LAST},"Investing")'
ws[f"E{end + 3}"].number_format = NUM
ws.cell(row=end + 4, column=2, value="Financing category total").font = BLACK
ws[f"E{end + 4}"] = f'=SUMIFS({AMT},Mapping!$E${FIRST}:$E${LAST},"Financing")'
ws[f"E{end + 4}"].number_format = NUM
ws.cell(row=end + 5, column=2, value="Components not mapped to a listed IFRS 18 line (must be nil)").font = BLACK
listed = [l for l, c in LINES if c not in (None, "(IAS 1 only)")]
ws[f"E{end + 5}"] = f"=SUM({AMT})-(" + "+".join(f"E{pos[l]}" for l in listed) + ")"
ws[f"E{end + 5}"].number_format = NUM
R_RECON, R_OPCAT, R_INV, R_FIN, R_UNMAP = end + 1, end + 2, end + 3, end + 4, end + 5
ws.freeze_panes = "C7"

# ---------------------------------------------------------------- Quarterly
ws = wb.create_sheet("Quarterly")
title(ws, "Quarterly: IFRS 18 statement for each period (IFRS 18.C4-C5)",
      "Each column restates the IAS 1 amounts entered on Input_IAS1 for that period.")
header(ws, 4, ["", "IFRS 18 line item"] + PERIODS, [3, 46] + [13] * len(PERIODS))
QL = ["Revenue", "Cost of sales", "Distribution costs", "Administrative expenses", "Other operating income",
      "WPPF and WWF", "Other operating expenses", "OP", "Interest income (effective interest method)",
      "Dividend income", "Share of profit of associate", "PBFIT", "Interest on borrowings",
      "Interest on lease liabilities", "PBT", "Income tax expense", "PROFIT", "", "CHKPBT", "CHKPROFIT"]
qpos = {}
for k, lab in enumerate(QL):
    qpos[lab] = 5 + k
for lab in QL:
    rr = qpos[lab]
    names = {"OP": "Operating profit", "PBFIT": "Profit before financing and income taxes",
             "PBT": "Profit before taxation", "PROFIT": "Profit for the period",
             "CHKPBT": "Check: PBT equals published IAS 1", "CHKPROFIT": "Check: profit equals published IAS 1"}
    if lab == "":
        continue
    ws.cell(row=rr, column=2, value=names.get(lab, lab)).font = BOLD if lab in names else BLACK
    for p in range(len(PERIODS)):
        col = chr(ord("C") + p)
        src = chr(ord("D") + p)
        rng = f"Input_IAS1!${src}${FIRST}:${src}${LAST}"
        if lab == "OP":
            f = f"=SUM({col}{qpos['Revenue']}:{col}{qpos['Other operating expenses']})"
        elif lab == "PBFIT":
            f = f"={col}{qpos['OP']}+SUM({col}{qpos['Interest income (effective interest method)']}:{col}{qpos['Share of profit of associate']})"
        elif lab == "PBT":
            f = f"={col}{qpos['PBFIT']}+{col}{qpos['Interest on borrowings']}+{col}{qpos['Interest on lease liabilities']}"
        elif lab == "PROFIT":
            f = f"={col}{qpos['PBT']}+{col}{qpos['Income tax expense']}"
        elif lab == "CHKPBT":
            f = f'=IF(COUNT(Input_IAS1!{src}{PUB_PBT})=0,"n/a",IF(ROUND({col}{qpos["PBT"]}-Input_IAS1!{src}{PUB_PBT},2)=0,"OK","ERROR"))'
        elif lab == "CHKPROFIT":
            f = f'=IF(COUNT(Input_IAS1!{src}{PUB_PROFIT})=0,"n/a",IF(ROUND({col}{qpos["PROFIT"]}-Input_IAS1!{src}{PUB_PROFIT},2)=0,"OK","ERROR"))'
        else:
            f = f'=SUMIFS({rng},Mapping!$D${FIRST}:$D${LAST},"{lab}")'
        c = ws[f"{col}{rr}"]
        c.value = f
        c.number_format = NUM
        c.font = BOLD if lab in ("OP", "PBFIT", "PBT", "PROFIT") else BLACK
        if lab in ("OP", "PBFIT", "PBT", "PROFIT"):
            c.border = TOP
# Reconciliation block (IFRS 18.C5): IAS 1 amount, reclassification, IFRS 18 amount, per period
RB = 28
ws.cell(row=RB - 1, column=2, value="Line-by-line reconciliation for each period (IFRS 18.C3 / C5)").font = BOLD
recon_lines = [l for l, c in LINES if c is not None]
blocks = [("IAS 1 (as previously presented)", "C"), ("Reclassification", None), ("IFRS 18 (restated)", "D")]
r0 = RB
for bt, mapcol in blocks:
    ws.cell(row=r0, column=2, value=bt).font = HDR
    ws.cell(row=r0, column=2).fill = HDR_FILL
    for p in range(len(PERIODS)):
        hc = ws.cell(row=r0, column=3 + p, value=PERIODS[p])
        hc.font = HDR
        hc.fill = HDR_FILL
    start = r0 + 1
    for k, lab in enumerate(recon_lines):
        rr = start + k
        ws.cell(row=rr, column=2, value=lab).font = BLACK
        for p in range(len(PERIODS)):
            col = chr(ord("C") + p)
            src = chr(ord("D") + p)
            rng = f"Input_IAS1!${src}${FIRST}:${src}${LAST}"
            if mapcol:
                f = f'=SUMIFS({rng},Mapping!${mapcol}${FIRST}:${mapcol}${LAST},"{lab}")'
            else:
                ias_r = RB + 1 + k
                ifrs_r = RB + 2 * (len(recon_lines) + 3) + 1 + k
                f = f"={col}{ifrs_r}-{col}{ias_r}"
            c = ws[f"{col}{rr}"]
            c.value = f
            c.number_format = NUM
            c.font = BLACK
    tr = start + len(recon_lines)
    ws.cell(row=tr, column=2, value="Total (profit for the period; reclassification must be nil)").font = BOLD
    for p in range(len(PERIODS)):
        col = chr(ord("C") + p)
        c = ws[f"{col}{tr}"]
        c.value = f"=SUM({col}{start}:{col}{tr - 1})"
        c.number_format = NUM
        c.font = BOLD
        c.border = TOP
    r0 = tr + 2
Q_RECLASS_TOTAL = RB + 2 * len(recon_lines) + 4
ws.freeze_panes = "C5"

# ---------------------------------------------------------------- Specified_Expenses
ws = wb.create_sheet("Specified_Expenses")
title(ws, "Specified expenses by function line (IFRS 18.83)",
      "Totals are case facts. Split by function line is ILLUSTRATIVE: replace with ledger data (yellow).")
header(ws, 4, ["Expense", "Cost of sales", "Distribution costs", "Administrative expenses", "Total of split",
               "Total per ledger", "Difference"], [34, 15, 18, 22, 15, 16, 13])
SPEC = [("Depreciation", [60, 180, 40], 280), ("Amortisation", [0, 0, 20], 20),
        ("Employee benefits", [230, 560, 360], 1150), ("Impairment losses (IAS 36)", [0, 0, 0], 0),
        ("Inventory write-downs", [45, 0, 0], 45)]
for k, (lab, split, tot) in enumerate(SPEC):
    rr = 5 + k
    ws.cell(row=rr, column=1, value=lab).font = BLACK
    for j, v in enumerate(split):
        c = ws.cell(row=rr, column=2 + j, value=v)
        c.font = BLUE
        c.fill = YELLOW
        c.number_format = NUM
    ws[f"E{rr}"] = f"=SUM(B{rr}:D{rr})"
    ws[f"F{rr}"] = tot
    ws[f"F{rr}"].font = BLUE
    ws[f"G{rr}"] = f"=E{rr}-F{rr}"
    for col in "EFG":
        ws[f"{col}{rr}"].number_format = NUM
ws["A11"] = "Line items outside the operating category that include these expenses (IFRS 18.83(b)(ii))"
ws["A11"].font = BOLD
ws["A12"] = "None"
ws["A12"].font = BLUE
ws["A12"].fill = YELLOW
ws["A14"] = "Source: totals are case facts (depreciation 280, amortisation 20, employee benefits 1,150, inventory write-downs 45). Split is an illustrative assumption in the manual, section 6.2."
ws["A14"].font = Font(name=F, italic=True)

# ---------------------------------------------------------------- MPM_EBITDA
ws = wb.create_sheet("MPM_EBITDA")
title(ws, "EBITDA and Adjusted profit after tax (IFRS 18.117-123, B141)", "Uses the period chosen in Restatement!C4; D&A from Specified_Expenses (annual FY2026 totals: replace for other periods).")
ws.column_dimensions["A"].width = 58
ws.column_dimensions["B"].width = 16
ws.column_dimensions["C"].width = 60
rest = "Restatement"
items = [
    (4, "Inputs", None, None),
    (5, "Depreciation", "=Specified_Expenses!F5", "Link: Specified_Expenses"),
    (6, "Amortisation", "=Specified_Expenses!F6", "Link: Specified_Expenses"),
    (7, "IAS 36 impairment losses in operating profit", "=Specified_Expenses!F8", "Must be added back for IFRS 18.118(b)"),
    (8, "Gain on disposal of delivery vehicles", f'=SUMIFS({AMT.replace("$D$4","Restatement!$D$4")},Mapping!$B${FIRST}:$B${LAST},"Gain on disposal of delivery vehicles")', "Link: Input_IAS1, period chosen in Restatement!C4"),
    (9, "Tax rate applied to reconciling item (B141 method)", 0.29, "ASSUMPTION: illustrative statutory rate; tax team to confirm"),
    (10, "Non-controlling interest share", 0, "Saher has no NCI"),
    (12, "EBITDA", None, None),
    (13, "Operating profit, IAS 1 (as previously reported)", f"={rest}!C{pos['OP']}", "Link: Restatement (period in Restatement!C4)"),
    (14, "EBITDA, old basis", "=B13+B5+B6", "MPM if still published (IFRS 18.117)"),
    (15, "Operating profit, IFRS 18", f"={rest}!E{pos['OP']}", "Link: Restatement"),
    (16, "EBITDA, IFRS 18 basis (operating profit before D&A and IAS 36 impairments)", "=B15+B5+B6+B7", "Not an MPM: IFRS 18.118(b)"),
    (17, "Difference (investment income moved to investing)", "=B14-B16", ""),
    (19, "Adjusted profit after tax (MPM)", None, None),
    (20, "Profit for the year", f"={rest}!E{pos['PROFIT']}", "Link: Restatement"),
    (21, "Less: gain on disposal of delivery vehicles", "=-B8", ""),
    (22, "Tax effect of reconciling item", "=B8*B9", "IFRS 18.123(d)"),
    (23, "NCI effect of reconciling item", "=-(B21+B22)*B10", "IFRS 18.123(d)"),
    (24, "Adjusted profit after tax", "=B20+B21+B22", ""),
]
for rr, lab, f, note in items:
    ws.cell(row=rr, column=1, value=lab).font = BOLD if f is None else BLACK
    if f is not None:
        c = ws.cell(row=rr, column=2, value=f)
        c.number_format = PCT if rr in (9, 10) else NUM1
        c.font = BLUE if isinstance(f, (int, float)) else (GREEN if "!" in str(f) else BLACK)
        if rr in (9, 10):
            c.fill = YELLOW
    if note:
        ws.cell(row=rr, column=3, value=note).font = Font(name=F, italic=True)
ws["B9"].comment = Comment("Illustrative 29% statutory rate. Replace with the rate confirmed by the tax team and disclose the B141 method.", "Template")

# Tax-rate sensitivity (super tax)
ws["A26"] = "Tax-rate sensitivity (B141(a) statutory rate)"
ws["A26"].font = BOLD
sens = [
    (27, "Super tax rate on income above Rs 500 million", 0.08, "ASSUMPTION: PwC Worldwide Tax Summaries, reviewed 24 Aug 2026; tax team to confirm", PCT),
    (28, "Statutory rate including super tax", "=B9+B27", "", PCT),
    (29, "Tax effect at rate including super tax", "=B8*B28", "IFRS 18.123(d), B141(a)", NUM1),
    (30, "Adjusted profit after tax at rate including super tax", "=B20+B21+B29", "Compare with B24", NUM1),
]
for rr, lab, f, note, fmt in sens:
    ws.cell(row=rr, column=1, value=lab).font = BLACK
    c = ws.cell(row=rr, column=2, value=f)
    c.number_format = fmt
    c.font = BLUE if isinstance(f, (int, float)) else BLACK
    if isinstance(f, (int, float)):
        c.fill = YELLOW
    if note:
        ws.cell(row=rr, column=3, value=note).font = Font(name=F, italic=True)

# ---------------------------------------------------------------- Covenant
ws = wb.create_sheet("Covenant")
title(ws, "Term-loan covenant: EBITDA at least X times finance costs", "Basis depends on the loan agreement (not in case facts).")
ws.column_dimensions["A"].width = 50
ws.column_dimensions["B"].width = 16
ws.column_dimensions["C"].width = 16
ws["B4"] = "Old basis"
ws["C4"] = "IFRS 18 basis"
for c in ("B4", "C4"):
    ws[c].font = HDR
    ws[c].fill = HDR_FILL
ws["A4"].fill = HDR_FILL
cov = [
    (5, "Required multiple (x)", 4, 4, MULT),
    (6, "EBITDA", "=MPM_EBITDA!B14", "=MPM_EBITDA!B16", NUM),
    (7, "Finance costs", f"=-{rest}!C{pos['Finance costs']}", f"=-({rest}!E{pos['Interest on borrowings']}+{rest}!E{pos['Interest on lease liabilities']})", NUM),
    (8, "Cover (x)", "=IF(B7=0,0,B6/B7)", "=IF(C7=0,0,C6/C7)", MULT),
    (9, "Minimum EBITDA", "=B5*B7", "=C5*C7", NUM),
    (10, "Headroom: EBITDA can fall by", "=B6-B9", "=C6-C9", NUM),
    (11, "Headroom as % of EBITDA", "=IF(B6=0,0,B10/B6)", "=IF(C6=0,0,C10/C6)", PCT),
    (12, "Finance costs could rise to", "=B6/B5", "=C6/C5", NUM),
    (13, "Finance cost increase before breach", "=IF(B7=0,0,B12/B7-1)", "=IF(C7=0,0,C12/C7-1)", PCT),
    (14, "Compliant?", '=IF(B8>=B5,"Yes","BREACH")', '=IF(C8>=C5,"Yes","BREACH")', None),
    (16, "Equivalent multiple on IFRS 18 basis (old multiple x new EBITDA / old EBITDA)", None, "=IF(B6=0,0,B5*C6/B6)", '0.00"x"'),
]
for rr, lab, b, c, fmt in cov:
    ws.cell(row=rr, column=1, value=lab).font = BLACK
    for col, v in (("B", b), ("C", c)):
        if v is None:
            continue
        cell = ws[f"{col}{rr}"]
        cell.value = v
        if fmt:
            cell.number_format = fmt
        if isinstance(v, (int, float)):
            cell.font = BLUE
            cell.fill = YELLOW
        elif "!" in str(v):
            cell.font = GREEN
ws["A18"] = "Levy sensitivity (IFRS 18.67; ICAP ASB 2024 guidance on minimum and final taxes)"
ws["A18"].font = BOLD
lev = [
    (19, "Part of the tax charge that is a levy (classified in operating)", None, 0, NUM),
    (20, "EBITDA, IFRS 18 basis, after levy", None, "=C6-C19", NUM),
    (21, "Cover after levy (x)", None, "=IF(C7=0,0,C20/C7)", MULT),
    (22, "Compliant after levy?", None, '=IF(C21>=C5,"Yes","BREACH")', None),
    (23, "Levy that would cause a breach (equals IFRS 18 headroom)", None, "=C10", NUM),
]
for rr, lab, b, c, fmt in lev:
    ws.cell(row=rr, column=1, value=lab).font = BLACK
    cell = ws[f"C{rr}"]
    cell.value = c
    if fmt:
        cell.number_format = fmt
    if isinstance(c, (int, float)):
        cell.font = BLUE
        cell.fill = YELLOW
ws["C19"].comment = Comment("Enter any final tax or minimum-tax levy that the tax team says is outside IAS 12. Case facts treat all 450 as income tax, so the default is nil.", "Template")
ws["A25"] = "Source: covenant of 4x EBITDA to finance costs is a case fact. Definitions, testing dates and any frozen-GAAP clause must be taken from the loan agreement. Levy amount is not in the case facts (default nil)."
ws["A25"].font = Font(name=F, italic=True)

# ---------------------------------------------------------------- Cash_Flow
ws = wb.create_sheet("Cash_Flow")
title(ws, "Cash flow statement changes (IAS 7.18(b), 33A, 34A)", "Profit figures follow Restatement!C4; cash inputs below are FY2026 case facts. W and T are the same under both methods.")
ws.column_dimensions["A"].width = 52
for col in "BCD":
    ws.column_dimensions[col].width = 18
ws["A4"] = "Cash flow inputs (FY2026, case facts)"
ws["A4"].font = BOLD
cin = [(5, "Interest paid", 395), (6, "Interest received", 135), (7, "Dividends received", 40),
       (8, "Dividends paid", 300), (9, "Working-capital movements (W)", 0), (10, "Income tax paid (T)", 0)]
for rr, lab, v in cin:
    ws.cell(row=rr, column=1, value=lab).font = BLACK
    c = ws.cell(row=rr, column=2, value=v)
    c.font = BLUE
    c.number_format = NUM
    if rr >= 9:
        c.fill = YELLOW
ws["C9"] = "Not in case facts: enter from ledger"
ws["C10"] = "Not in case facts: enter from ledger"
for c in ("C9", "C10"):
    ws[c].font = Font(name=F, italic=True)
ws["A12"] = "Operating activities, indirect method"
ws["B12"] = "Today (from PBT)"
ws["C12"] = "IFRS 18 (from operating profit)"
for c in ("A12", "B12", "C12"):
    ws[c].font = HDR
    ws[c].fill = HDR_FILL
bridge = [
    (13, "Starting point", f"={rest}!C{pos['PBT']}", f"={rest}!E{pos['OP']}"),
    (14, "Add back finance costs", f"=-{rest}!C{pos['Finance costs']}", 0),
    (15, "Less interest and dividend income", f"=-({rest}!E{pos['Interest income (effective interest method)']}+{rest}!E{pos['Dividend income']})", 0),
    (16, "Less share of profit of associate", f"=-{rest}!E{pos['Share of profit of associate']}", 0),
    (17, "Add depreciation and amortisation", "=MPM_EBITDA!B5+MPM_EBITDA!B6", "=MPM_EBITDA!B5+MPM_EBITDA!B6"),
    (18, "Less gain on vehicle disposals (proceeds are investing)", "=-MPM_EBITDA!B8", "=-MPM_EBITDA!B8"),
    (19, "Working-capital movements", "=B9", "=B9"),
    (20, "Income tax paid", "=-B10", "=-B10"),
    (21, "Interest paid", "=-B5", 0),
    (22, "Interest received", "=B6", 0),
    (23, "Dividends received", "=B7", 0),
    (24, "Net cash from operating activities", "=SUM(B13:B23)", "=SUM(C13:C23)"),
]
for rr, lab, b, c in bridge:
    ws.cell(row=rr, column=1, value=lab).font = BOLD if rr == 24 else BLACK
    for col, v in (("B", b), ("C", c)):
        cell = ws[f"{col}{rr}"]
        cell.value = v
        cell.number_format = NUM
        cell.font = BOLD if rr == 24 else (GREEN if "!" in str(v) else BLACK)
        if rr == 24:
            cell.border = TOP
ws["A26"] = "Effect by section"
ws["B26"] = "Change"
for c in ("A26", "B26"):
    ws[c].font = HDR
    ws[c].fill = HDR_FILL
ws["A27"] = "Operating"
ws["B27"] = "=C24-B24"
ws["A28"] = "Investing (interest and dividends received)"
ws["B28"] = "=B6+B7"
ws["A29"] = "Financing (interest paid)"
ws["B29"] = "=-B5"
ws["A30"] = "Net change in cash (must be nil)"
ws["B30"] = "=SUM(B27:B29)"
for rr in range(27, 31):
    ws[f"B{rr}"].number_format = NUM
ws["A30"].font = BOLD

# ---------------------------------------------------------------- Checks
ws = wb.create_sheet("Checks")
title(ws, "Checks: every row must read OK", "Period checked on Restatement = Restatement!C4.")
ws.column_dimensions["A"].width = 70
ws.column_dimensions["B"].width = 12
checks = [
    ("Every component has a category", f'=IF(COUNTIFS(Mapping!$B${FIRST}:$B${LAST},"<>",Mapping!$E${FIRST}:$E${LAST},"")=0,"OK","ERROR")'),
    ("Reclassification column totals nil", f'=IF(ROUND(Restatement!D{R_RECON},2)=0,"OK","ERROR")'),
    ("Every component maps to a listed IFRS 18 line", f'=IF(ROUND(Restatement!E{R_UNMAP},2)=0,"OK","ERROR")'),
    ("Operating profit by line equals operating category total", f'=IF(ROUND(Restatement!E{pos["OP"]}-Restatement!E{R_OPCAT},2)=0,"OK","ERROR")'),
    ("PBFIT = operating profit + investing category", f'=IF(ROUND(Restatement!E{pos["PBFIT"]}-Restatement!E{pos["OP"]}-Restatement!E{R_INV},2)=0,"OK","ERROR")'),
    ("Profit before tax unchanged (IAS 1 vs IFRS 18)", f'=IF(ROUND(Restatement!C{pos["PBT"]}-Restatement!E{pos["PBT"]},2)=0,"OK","ERROR")'),
    ("Profit for the period unchanged (IAS 1 vs IFRS 18)", f'=IF(ROUND(Restatement!C{pos["PROFIT"]}-Restatement!E{pos["PROFIT"]},2)=0,"OK","ERROR")'),
    ("IAS 1 operating profit agrees to published", f'=IF(COUNT(INDEX(Input_IAS1!$D${PUB_OP}:$J${PUB_OP},1,Restatement!$D$4))=0,"n/a",IF(ROUND(Restatement!C{pos["OP"]}-INDEX(Input_IAS1!$D${PUB_OP}:$J${PUB_OP},1,Restatement!$D$4),2)=0,"OK","ERROR"))'),
    ("IAS 1 profit before tax agrees to published", f'=IF(COUNT(INDEX(Input_IAS1!$D${PUB_PBT}:$J${PUB_PBT},1,Restatement!$D$4))=0,"n/a",IF(ROUND(Restatement!C{pos["PBT"]}-INDEX(Input_IAS1!$D${PUB_PBT}:$J${PUB_PBT},1,Restatement!$D$4),2)=0,"OK","ERROR"))'),
    ("Quarterly: reclassification totals nil for every period", f'=IF(SUMPRODUCT(ABS(Quarterly!C{Q_RECLASS_TOTAL}:I{Q_RECLASS_TOTAL}))=0,"OK","ERROR")'),
    ("Specified expenses: split equals ledger totals", '=IF(SUMPRODUCT(ABS(Specified_Expenses!G5:G9))=0,"OK","ERROR")'),
    ("Cash flow: net change in cash is nil", '=IF(ROUND(Cash_Flow!B30,2)=0,"OK","ERROR")'),
    ("Cash flow: operating cash flow difference equals interest/dividend reclassification", '=IF(ROUND(Cash_Flow!B27-(Cash_Flow!B5-Cash_Flow!B6-Cash_Flow!B7),2)=0,"OK","ERROR")'),
    ("FY2026 worked example: restated operating profit = 1,665", f'=IF(Restatement!C4<>"FY2026","n/a",IF(Restatement!E{pos["OP"]}=1665,"OK","ERROR"))'),
    ("MPM tax sensitivity: Adjusted PAT difference equals gain x super tax", '=IF(ROUND(MPM_EBITDA!B30-MPM_EBITDA!B24-MPM_EBITDA!B8*MPM_EBITDA!B27,4)=0,"OK","ERROR")'),
    ("Levy sensitivity: EBITDA after levy reconciles", '=IF(ROUND(Covenant!C6-Covenant!C19-Covenant!C20,2)=0,"OK","ERROR")'),
    ("FY2026 worked example: PBFIT = 1,920", f'=IF(Restatement!C4<>"FY2026","n/a",IF(Restatement!E{pos["PBFIT"]}=1920,"OK","ERROR"))'),
]
header(ws, 4, ["Check", "Result"])
for k, (lab, f) in enumerate(checks):
    rr = 5 + k
    ws.cell(row=rr, column=1, value=lab).font = BLACK
    ws.cell(row=rr, column=2, value=f).font = BOLD
last_chk = 4 + len(checks)
ws.cell(row=last_chk + 2, column=1, value="Overall").font = BOLD
ws.cell(row=last_chk + 2, column=2, value=f'=IF(COUNTIF(B5:B{last_chk},"ERROR")=0,"ALL OK","FIX ERRORS")').font = BOLD
red = PatternFill("solid", fgColor="FFC7CE")
green = PatternFill("solid", fgColor="C6EFCE")
ws.conditional_formatting.add(f"B5:B{last_chk + 2}", CellIsRule(operator="equal", formula=['"ERROR"'], fill=red))
ws.conditional_formatting.add(f"B5:B{last_chk + 2}", CellIsRule(operator="equal", formula=['"OK"'], fill=green))

for s in wb.worksheets:
    default_font(s)
    s.sheet_view.showGridLines = False

OUT.parent.mkdir(exist_ok=True)
wb.save(OUT)
print(OUT)

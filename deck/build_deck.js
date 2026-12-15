// Builds deck/Saher_IFRS18_Audit_Committee.pptx
// Run: NODE_PATH=<dir with pptxgenjs, react-icons, react, react-dom, sharp> node deck/build_deck.js
const path = require("path");
const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const fa = require("react-icons/fa");
const { applyTheme } = require(process.env.PPTX_SKILL + "/scripts/apply_theme.js");

const OUT = path.join(__dirname, "Saher_IFRS18_Audit_Committee.pptx");

const THEME = {
  name: "Saher IFRS 18",
  headFontFace: "Cambria",
  bodyFontFace: "Calibri",
  colors: {
    dk1: "1B2B26", lt1: "FFFFFF", dk2: "1B4332", lt2: "EEF3F0",
    accent1: "1B4332", accent2: "C9861A", accent3: "52796F", accent4: "B23A48",
    accent5: "84A98C", accent6: "6C757D", hlink: "1B4332", folHlink: "52796F",
  },
};
const HEX = { green: "1B4332", amber: "C9861A", sage: "52796F", red: "B23A48", light: "EEF3F0", grey: "6C757D", mint: "84A98C" };

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.33 x 7.5
pres.author = "Saher Distributors Limited, Finance";
pres.title = "IFRS 18: what changes for Saher";
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
const C = pres.SchemeColor;

// ---------- layouts
pres.defineSlideMaster({
  title: "TITLE_DARK",
  background: { color: C.text2 },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.8, y: 2.2, w: 11.7, h: 1.6, fontFace: "Cambria", fontSize: 44, bold: true, color: C.background1, valign: "bottom" }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: 0.8, y: 4.0, w: 11.7, h: 1.4, fontFace: "Calibri", fontSize: 20, color: C.background2, valign: "top" }, text: "" } },
  ],
});
pres.defineSlideMaster({
  title: "CONTENT",
  background: { color: C.background1 },
  margin: [0.5, 0.6, 0.7, 0.6],
  objects: [
    { placeholder: { options: { name: "kicker", type: "body", x: 0.6, y: 0.3, w: 12.1, h: 0.35, fontFace: "Calibri", fontSize: 12, bold: true, color: C.accent2, charSpacing: 1 }, text: "" } },
    { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 0.62, w: 12.1, h: 0.85, fontFace: "Cambria", fontSize: 30, bold: true, color: C.text2, valign: "top", align: "left" }, text: "" } },
    { text: { text: "Saher Distributors Limited  |  Audit Committee  |  IFRS 18", options: { x: 0.6, y: 7.08, w: 7, h: 0.3, fontFace: "Calibri", fontSize: 10, color: C.accent6 } } },
  ],
  slideNumber: { x: 12.2, y: 7.08, w: 0.5, h: 0.3, fontFace: "Calibri", fontSize: 10, color: C.accent6, align: "right" },
});

// ---------- helpers
async function icon(Comp, hex) {
  const svg = ReactDOMServer.renderToStaticMarkup(React.createElement(Comp, { color: "#" + hex, size: 256 }));
  const buf = await sharp(Buffer.from(svg)).resize(256, 256).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}
function source(slide, text) {
  slide.addText("Source: " + text, { x: 0.6, y: 6.72, w: 12.1, h: 0.32, fontSize: 10, italic: true, color: C.accent6, isTextBox: true, objectName: "Source line", margin: 0 });
}
function content(section, kicker, title) {
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: section });
  s.addText(kicker, { placeholder: "kicker" });
  s.addText(title, { placeholder: "title" });
  return s;
}
function circleIcon(slide, data, x, y, d, fill) {
  slide.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: fill }, line: { color: fill }, objectName: "Icon circle" });
  slide.addImage({ data, x: x + d * 0.22, y: y + d * 0.22, w: d * 0.56, h: d * 0.56, objectName: "Icon" });
}
function card(slide, x, y, w, h, fill, name) {
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.08, fill: { color: fill }, line: { color: fill }, objectName: name || "Card" });
}

(async () => {
  const I = {
    scale: await icon(fa.FaBalanceScale, "FFFFFF"),
    chart: await icon(fa.FaChartBar, "FFFFFF"),
    layers: await icon(fa.FaLayerGroup, "FFFFFF"),
    landmark: await icon(fa.FaLandmark, "FFFFFF"),
    users: await icon(fa.FaUsers, "FFFFFF"),
    globe: await icon(fa.FaGlobe, "FFFFFF"),
    gavel: await icon(fa.FaGavel, "FFFFFF"),
    file: await icon(fa.FaFileAlt, "FFFFFF"),
    cal: await icon(fa.FaCalendarAlt, "FFFFFF"),
    search: await icon(fa.FaSearchDollar, "FFFFFF"),
    flag: await icon(fa.FaFlagCheckered, "FFFFFF"),
  };

  // ================= 1. Title
  pres.addSection({ title: "Opening" });
  let s = pres.addSlide({ masterName: "TITLE_DARK", sectionTitle: "Opening" });
  s.addText("IFRS 18: what changes for Saher, and what we need from the Committee", { placeholder: "title" });
  s.addText([
    { text: "Audit Committee briefing  |  Presented by the Chief Financial Officer", options: { breakLine: true } },
    { text: "Prepared 15 December 2026 for the Q3 FY2027 meeting  |  Rs million unless stated" },
  ], { placeholder: "body" });
  s.addNotes(
    "[About 0.5 minutes; total talk about 18 minutes, leaving 2 for questions] Good morning. This item is about IFRS 18, the new standard that replaces IAS 1 for how we present our financial statements. " +
    "I want to cover four things in twenty minutes: what is changing and when; what it does to our reported results; the decisions we need from this Committee; and the main risks and next steps. " +
    "The headline is that nothing about our business or our profit changes, but the way our profit and cash flows are presented does, and so do the numbers we give our lender and our investors. " +
    "Because the comparative year, FY2027, is already running, some of these decisions need to be taken today rather than next year. " +
    "All amounts are in rupees million, and the FY2026 figures are used as an illustration of how the restated comparative will look."
  );

  // ================= 2. Key messages
  s = content("Opening", "KEY MESSAGES", "Profit is unchanged; EBITDA and covenant headroom fall");
  const stats = [
    ["1 Jul 2027", "First IFRS 18 year begins (FY2028). FY2027 is restated as the comparative.", HEX.green],
    ["−180", "Operating profit: 1,845 becomes 1,665 as investment income moves to investing.", HEX.sage],
    ["4.79x", "Covenant cover on IFRS 18 EBITDA, down from 5.23x. Minimum is 4.0x.", HEX.amber],
    ["+220", "Operating cash flow, with no change in cash: interest and dividends reclassified.", HEX.green],
  ];
  stats.forEach((st, i) => {
    const x = 0.6 + i * 3.05;
    card(s, x, 1.75, 2.85, 2.9, C.background2, "Stat card " + (i + 1));
    s.addText(st[0], { x: x + 0.2, y: 1.95, w: 2.45, h: 1.1, fontFace: "Cambria", fontSize: 40, bold: true, color: st[2], isTextBox: true, margin: 0 });
    s.addText(st[1], { x: x + 0.2, y: 3.1, w: 2.45, h: 1.4, fontSize: 15, color: C.text1, valign: "top", isTextBox: true, margin: 0 });
  });
  card(s, 0.6, 4.95, 12.1, 1.2, C.text2, "Message banner");
  s.addText([
    { text: "Unchanged: ", options: { bold: true, color: C.background1 } },
    { text: "revenue 18,000, profit before tax 1,510, profit for the year 1,060.  ", options: { color: C.background1 } },
    { text: "Today: ", options: { bold: true, color: C.accent2 } },
    { text: "five decisions for the Committee (slide 13).", options: { color: C.background1 } },
  ], { x: 0.9, y: 5.05, w: 11.5, h: 1.0, fontSize: 18, valign: "middle", isTextBox: true, margin: 0 });
  source(s, "IFRS 18.C1–C3, 53, 118(b); IAS 7.34A; S.R.O. 2444(I)/2025, p. 1; FY2026 case figures");
  s.addNotes(
    "[About 1 minute] Four numbers summarise the paper. First, the date: our first IFRS 18 year starts on 1 July 2027, but because the standard is applied retrospectively, the year we are in now has to be restated as the comparative. " +
    "Second, operating profit falls by 180 million, from 1,845 to 1,665, because profit on bank deposits and T-bills, and dividends, move out of operating profit into a new investing category. " +
    "Third, if EBITDA keeps being calculated from operating profit, it falls from 2,145 to 1,965, and our loan covenant cover falls from 5.23 times to 4.79 times against a minimum of 4. We stay compliant, but with less room. " +
    "Fourth, operating cash flow rises by 220 million on paper, because interest paid moves to financing and interest and dividends received move to investing. There is no change in actual cash. " +
    "Revenue, profit before tax and profit for the year do not change at all. We will ask you for five decisions on slide 13."
  );

  // ================= 3. Why
  pres.addSection({ title: "A. What is changing and when" });
  s = content("A. What is changing and when", "A  |  WHAT IS CHANGING AND WHEN", "IFRS 18 replaces IAS 1 to make profit comparable");
  const why = [
    [I.layers, "Defined structure", "Five categories: operating, investing, financing, income taxes, discontinued operations. Two new required subtotals: operating profit, and profit before financing and income taxes.", "IFRS 18.47, 69"],
    [I.chart, "Disciplined MPMs", "Company-specific measures used publicly are explained, reconciled and tax-effected in one note inside the financial statements.", "IFRS 18.117, 122–123"],
    [I.search, "Better grouping", "Stronger aggregation rules, limits on vague \"other\" labels, and a note of key expenses by nature for function presenters.", "IFRS 18.41, 83, B25–B26"],
  ];
  why.forEach((w, i) => {
    const x = 0.6 + i * 4.1;
    card(s, x, 1.75, 3.85, 3.55, C.background2, "Pillar " + (i + 1));
    circleIcon(s, w[0], x + 0.25, 1.95, 0.8, HEX.green);
    s.addText(w[1], { x: x + 1.2, y: 2.05, w: 2.5, h: 0.6, fontFace: "Cambria", fontSize: 20, bold: true, color: C.text2, valign: "middle", isTextBox: true, margin: 0 });
    s.addText(w[2], { x: x + 0.25, y: 2.95, w: 3.35, h: 1.9, fontSize: 15, color: C.text1, valign: "top", isTextBox: true, margin: 0 });
    s.addText(w[3], { x: x + 0.25, y: 4.85, w: 3.35, h: 0.3, fontSize: 11, italic: true, color: C.accent3, isTextBox: true, margin: 0 });
  });
  card(s, 0.6, 5.55, 12.1, 0.95, C.background2, "Evidence banner");
  s.addText([
    { text: "Why now: ", options: { bold: true, color: C.text2 } },
    { text: "in an IASB review, over 60 of 100 companies reported an operating profit, calculated in at least nine different ways. Effective for periods beginning on or after 1 January 2027; supersedes IAS 1.", options: { color: C.text1 } },
  ], { x: 0.85, y: 5.6, w: 11.6, h: 0.85, fontSize: 15, valign: "middle", isTextBox: true, margin: 0 });
  source(s, "IFRS 18.41, 47, 69, 83, 117, 122–123, B25–B26, C1, C8; IASB news release, 9 April 2024");
  s.addNotes(
    "[About 1 minute] Why is the IASB replacing IAS 1? IAS 1 told companies what to include but left the profit or loss statement largely unstructured. The IASB found that over 60 of 100 companies it looked at reported an operating profit, and they calculated it in at least nine different ways. " +
    "IFRS 18 responds in three ways. First, a defined structure: every item of income and expense goes into one of five categories, and two new subtotals are required, operating profit and profit before financing and income taxes. " +
    "Second, discipline over the measures companies choose themselves. The standard calls them management-defined performance measures. If we use them publicly, they must be explained, reconciled to an IFRS subtotal and tax-effected in a note in the financial statements. " +
    "Third, better grouping of information, including a note of key expenses by nature for companies like us that present expenses by function. " +
    "The standard applies to annual periods beginning on or after 1 January 2027 and supersedes IAS 1."
  );

  // ================= 4. Pakistan
  s = content("A. What is changing and when", "A  |  WHAT IS CHANGING AND WHEN", "In Pakistan, IFRS 18 is law for periods from 1 January 2027");
  const flow = [
    [I.globe, "April 2024", "IASB issues IFRS 18", "Effective 1 Jan 2027; earlier application permitted"],
    [I.users, "August 2025", "ICAP recommends", "ASB consulted in Karachi, Lahore and Islamabad; Council approved recommendation to SECP"],
    [I.landmark, "12 December 2025", "SECP S.R.O. 2444(I)/2025", "IAS 1 replaced by IFRS 18 for periods beginning on or after 1 Jan 2027"],
  ];
  flow.forEach((f, i) => {
    const x = 0.6 + i * 4.1;
    card(s, x, 1.75, 3.6, 3.0, C.background2, "Step " + (i + 1));
    circleIcon(s, f[0], x + 0.25, 1.95, 0.8, i === 2 ? HEX.amber : HEX.green);
    s.addText(f[1], { x: x + 1.2, y: 1.95, w: 2.3, h: 0.4, fontSize: 14, bold: true, color: C.accent2, isTextBox: true, margin: 0 });
    s.addText(f[2], { x: x + 1.2, y: 2.35, w: 2.3, h: 0.5, fontFace: "Cambria", fontSize: 17, bold: true, color: C.text2, isTextBox: true, margin: 0 });
    s.addText(f[3], { x: x + 0.25, y: 3.0, w: 3.1, h: 1.6, fontSize: 15, color: C.text1, valign: "top", isTextBox: true, margin: 0 });
    if (i < 2) s.addShape(pres.shapes.RIGHT_ARROW, { x: x + 3.65, y: 3.05, w: 0.4, h: 0.4, fill: { color: HEX.sage }, line: { color: HEX.sage }, objectName: "Arrow" });
  });
  card(s, 0.6, 5.0, 12.1, 1.5, C.text2, "Implication banner");
  s.addText([
    { text: "What it means for us", options: { bold: true, color: C.accent2, breakLine: true } },
    { text: "Saher is listed, so it must follow IFRS as notified. The S.R.O. is silent on early application, so we recommend adopting on the mandatory date. ICAP's public status table (dated 31 July 2024) is out of date; the S.R.O. is the authority.", options: { color: C.background1 } },
  ], { x: 0.9, y: 5.1, w: 11.5, h: 1.3, fontSize: 15, valign: "middle", isTextBox: true, margin: 0 });
  source(s, "IFRS 18.C1; ICAP Reports of the Boards 2025, pp. 162–163; S.R.O. 2444(I)/2025, p. 1; IFRS Foundation Pakistan profile, pp. 4, 8–9");
  s.addNotes(
    "[About 1 minute] In Pakistan a standard becomes binding when SECP notifies it, after ICAP recommends it. For IFRS 18 that process is complete. " +
    "ICAP's Accounting Standards Board consulted in Karachi, Lahore and Islamabad, and its Council approved the recommendation to SECP in August 2025. " +
    "SECP then issued S.R.O. 2444 of 2025, dated 12 December 2025. We have read the original notification. It replaces IAS 1 with IFRS 18 for annual periods beginning on or after 1 January 2027. " +
    "Two points. The notification says nothing about early application, so although the IASB allows it, we recommend adopting on the mandatory date. And ICAP's public adoption table is out of date and still shows IFRS 18 as not notified, so please rely on the S.R.O. itself."
  );

  // ================= 5. Timeline
  s = content("A. What is changing and when", "A  |  WHAT IS CHANGING AND WHEN", "For a 30 June year-end, the comparative year is already running");
  s.addShape(pres.shapes.LINE, { x: 0.9, y: 3.35, w: 11.5, h: 0, line: { color: HEX.sage, width: 3 }, objectName: "Timeline axis" });
  const ms = [
    ["1 Jul 2026", "Comparative year FY2027 begins (restated later)", HEX.sage, 0.9],
    ["15 Dec 2026", "Today", HEX.red, 2.65],
    ["31 Mar 2027", "Policy paper agreed with auditor; letter to lender", HEX.green, 4.4],
    ["30 Jun 2027", "FY2027 closes under IAS 1", HEX.sage, 6.15],
    ["30 Sep 2027", "First IFRS 18 quarter: new headings and C5 reconciliation", HEX.amber, 7.9],
    ["30 Jun 2028", "First IFRS 18 annual report with C3 reconciliation", HEX.amber, 9.65],
  ];
  ms.forEach((m, i) => {
    const x = m[3];
    s.addShape(pres.shapes.OVAL, { x: x + 0.7, y: 3.2, w: 0.3, h: 0.3, fill: { color: m[2] }, line: { color: "FFFFFF", width: 2 }, objectName: "Milestone " + (i + 1) });
    const up = i % 2 === 0;
    s.addText(m[0], { x: x, y: up ? 1.85 : 3.75, w: 1.7, h: 0.4, fontSize: 15, bold: true, color: m[2], align: "center", isTextBox: true, margin: 0 });
    s.addText(m[1], { x: x - 0.05, y: up ? 2.25 : 4.15, w: 1.8, h: 0.9, fontSize: 13, color: C.text1, align: "center", valign: "top", isTextBox: true, margin: 0 });
  });
  card(s, 0.6, 5.3, 12.1, 1.2, C.background2, "Quarter banner");
  s.addText([
    { text: "Comparative quarters closing now under IAS 1 ", options: { bold: true, color: C.text2 } },
    { text: "(30 Sep 2026, 31 Dec 2026, 31 Mar 2027) will each need an IFRS 18 version for the FY2028 interim reports. Data not captured now will be expensive to rebuild.", options: { color: C.text1 } },
  ], { x: 0.85, y: 5.35, w: 11.6, h: 1.1, fontSize: 15, valign: "middle", isTextBox: true, margin: 0 });
  source(s, "IFRS 18.C1–C5");
  s.addNotes(
    "[About 1.5 minutes] This is the slide I would most like the Committee to remember. Our first IFRS 18 annual period is the year ending 30 June 2028. But IFRS 18 is applied retrospectively, so FY2027, which began on 1 July 2026, must be restated and reconciled line by line in that first annual report. " +
    "The interim reports bite first. Our first IFRS 18 quarter ends 30 September 2027. In that report we must show the new headings and subtotals and reconcile the restated comparative quarter, the quarter to 30 September 2026, to what we published. The same applies at the half year and nine months. " +
    "So the quarters we are closing now under IAS 1 will each need an IFRS 18 version. The key data, interest and dividend cash flows and expenses by function line, needs to be captured from now on. " +
    "By 31 March 2027 we plan to agree our classification policy with the auditor and write to our lender."
  );

  // ================= 6. Structure
  s = content("A. What is changing and when", "A  |  WHAT IS CHANGING AND WHEN", "Every Saher income and expense line gets a category");
  const cats = [
    ["Operating", "Revenue, cost of sales, distribution, admin, scrap sales, vehicle disposal gains, WPPF/WWF, FX on supplier payable", HEX.green, "= Operating profit 1,665"],
    ["Investing", "Bank and T-bill profit 140, dividends 40, share of associate 75", HEX.sage, "= Profit before financing and income taxes 1,920"],
    ["Financing", "Interest on borrowings 350, interest on lease liabilities 60", HEX.amber, "= Profit before tax 1,510"],
    ["Income taxes", "Income tax expense 450", HEX.grey, "= Profit for the year 1,060"],
  ];
  cats.forEach((c, i) => {
    const y = 1.75 + i * 1.2;
    s.addShape(pres.shapes.RECTANGLE, { x: 0.6, y, w: 2.3, h: 1.0, fill: { color: c[2] }, line: { color: c[2] }, objectName: "Category " + c[0] });
    s.addText(c[0], { x: 0.6, y, w: 2.3, h: 1.0, fontFace: "Cambria", fontSize: 20, bold: true, color: "FFFFFF", align: "center", valign: "middle", isTextBox: true, margin: 0 });
    card(s, 3.05, y, 6.15, 1.0, C.background2, "Category items " + (i + 1));
    s.addText(c[1], { x: 3.25, y, w: 5.85, h: 1.0, fontSize: 15, color: C.text1, valign: "middle", isTextBox: true, margin: 0 });
    s.addText(c[3], { x: 9.35, y, w: 3.35, h: 1.0, fontSize: 15, bold: true, color: C.text2, valign: "middle", isTextBox: true, margin: 0 });
  });
  source(s, "IFRS 18.47, 52–53, 59–61, 67, 69–72, B48, B54(c), B65; FY2026 case figures");
  s.addNotes(
    "[About 1 minute] Here is how our own lines fall into the categories. Saher does not invest in assets or lend to customers as a main business activity, so the general rules apply. " +
    "Operating is the residual: revenue, cost of sales, distribution and admin costs, and also scrap sales and the gain on selling delivery vehicles, because vehicles are used in the business rather than held for a return. WPPF and WWF stay in operating because they are not income taxes under IAS 12. The exchange loss on the foreign supplier payable follows the payable into operating. " +
    "Investing takes profit on bank deposits and T-bills, dividends on listed shares and our share of the logistics associate. " +
    "Financing takes interest on the running finance and term loan, and also interest on lease liabilities, which the standard explicitly puts there. " +
    "Income tax sits on its own. WPPF, WWF and scrap sales are judgements we will put to the auditor in the policy paper."
  );

  // ================= 7. Restated P&L
  pres.addSection({ title: "B. Impact on Saher's results" });
  s = content("B. Impact on Saher's results", "B  |  IMPACT ON SAHER'S RESULTS", "Restated FY2026: operating profit −180, profit unchanged");
  const hdr = (t, al) => ({ text: t, options: { bold: true, color: "FFFFFF", fill: { color: HEX.green }, align: al || "right" } });
  const row = (a, b, c, d, bold) => [a, b, c, d].map((t, i) => ({ text: t, options: { bold: !!bold, align: i === 0 ? "left" : "right", fill: { color: bold ? HEX.light : "FFFFFF" } } }));
  const rows = [
    [hdr("Line item (Rs m)", "left"), hdr("IAS 1"), hdr("Reclass"), hdr("IFRS 18")],
    row("Gross profit", "3,600", "–", "3,600", true),
    row("Distribution and administrative expenses", "(1,970)", "–", "(1,970)"),
    row("Other income → other operating income (scrap 100, vehicle gain 30)", "310", "(180)", "130"),
    row("Other expenses → WPPF/WWF (70) and FX loss (25)", "(95)", "–", "(95)"),
    row("Operating profit", "1,845", "(180)", "1,665", true),
    row("Interest income 140 and dividend income 40 (investing)", "–", "180", "180"),
    row("Share of profit of associate (investing)", "75", "–", "75"),
    row("Profit before financing and income taxes", "–", "", "1,920", true),
    row("Interest on borrowings 350 and lease liabilities 60 (financing)", "(410)", "–", "(410)"),
    row("Profit before taxation", "1,510", "–", "1,510", true),
    row("Income tax expense", "(450)", "–", "(450)"),
    row("Profit for the year", "1,060", "–", "1,060", true),
  ];
  s.addTable(rows, { x: 0.6, y: 1.65, w: 12.1, colW: [7.3, 1.6, 1.6, 1.6], fontSize: 14, fontFace: "Calibri", color: "1B2B26", border: { type: "solid", pt: 0.5, color: "D0D7D3" }, rowH: 0.36, objectName: "Restated P&L table" });
  source(s, "IFRS 18.53, 60–61, 69–72, 75, C3; FY2026 case figures. Full line-by-line reconciliation: CFO paper §8.1; manual §5.3");
  s.addNotes(
    "[About 1.5 minutes] This is FY2026 restated, as a rehearsal of what FY2027 will look like. The full line-by-line version is in the paper and in the manual. " +
    "Gross profit, distribution and admin costs do not move. Other income of 310 splits: 130 of scrap sales and vehicle gains stays in operating; 180 of bank and T-bill profit and dividends moves to investing. Other expenses of 95 stay in operating, now labelled as WPPF and WWF and the exchange loss. " +
    "So operating profit falls from 1,845 to 1,665. Add the investing items and the associate and we reach a new subtotal, profit before financing and income taxes, of 1,920. " +
    "Finance costs of 410 become two financing lines, borrowings and leases. Profit before tax is still 1,510 and profit for the year still 1,060. " +
    "In the FY2028 annual report this table, prepared for FY2027, is the reconciliation the standard requires."
  );

  // ================= 8. OP and EBITDA chart
  s = content("B. Impact on Saher's results", "B  |  IMPACT ON SAHER'S RESULTS", "Operating profit and EBITDA both fall by 180");
  s.addChart(pres.charts.BAR, [
    { name: "Today (IAS 1)", labels: ["Operating profit", "EBITDA"], values: [1845, 2145] },
    { name: "IFRS 18 basis", labels: ["Operating profit", "EBITDA"], values: [1665, 1965] },
  ], {
    x: 0.6, y: 1.65, w: 7.4, h: 4.9, barDir: "col", barGapWidthPct: 60,
    chartColors: [HEX.sage, HEX.green], showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: "#,##0",
    dataLabelFontSize: 14, dataLabelColor: "1B2B26", dataLabelFontFace: "+mn-lt",
    showLegend: true, legendPos: "b", legendFontSize: 14, legendFontFace: "+mn-lt",
    catAxisLabelFontSize: 14, catAxisLabelColor: "1B2B26", catAxisLabelFontFace: "+mn-lt",
    valAxisHidden: true, valGridLine: { style: "none" }, catGridLine: { style: "none" },
    valAxisMinVal: 0, valAxisMaxVal: 2500,
    showTitle: true, title: "Rs million, FY2026", titleFontSize: 14, titleColor: "1B2B26", titleFontFace: "+mn-lt",
    objectName: "Operating profit and EBITDA chart",
  });
  card(s, 8.3, 1.65, 4.4, 4.9, C.background2, "Explanation card");
  s.addText([
    { text: "Why 180?", options: { bold: true, fontFace: "Cambria", fontSize: 20, color: C.text2, breakLine: true } },
    { text: "Bank and T-bill profit 140 + dividends 40 move to investing.", options: { fontSize: 15, breakLine: true } },
    { text: " ", options: { fontSize: 8, breakLine: true } },
    { text: "Recommended EBITDA", options: { bold: true, fontFace: "Cambria", fontSize: 20, color: C.text2, breakLine: true } },
    { text: "IFRS 18 operating profit + depreciation + amortisation + any IAS 36 impairments = 1,965. Defined this way it is outside the MPM rules.", options: { fontSize: 15, breakLine: true } },
    { text: " ", options: { fontSize: 8, breakLine: true } },
    { text: "Investor bridge: 2,145 − 140 − 40 = 1,965.", options: { fontSize: 15, bold: true, color: C.accent2 } },
  ], { x: 8.55, y: 1.85, w: 3.95, h: 4.5, valign: "top", color: C.text1, isTextBox: true, margin: 0 });
  source(s, "IFRS 18.53, 118(b); FY2026 case figures (D&A 300)");
  s.addNotes(
    "[About 1 minute] The chart shows the two headline measures side by side. Operating profit falls from 1,845 to 1,665 and EBITDA from 2,145 to 1,965. The whole 180 is bank and T-bill profit and dividend income, which are now investing items. " +
    "Including interest income in something called earnings before interest was always hard to defend, so we see this as a cleaner measure. " +
    "We recommend defining EBITDA from now on as IFRS 18 operating profit before depreciation, amortisation and any IAS 36 impairments. Defined that way, the standard says it is not a management-defined performance measure, so it needs no extra reconciliation note. " +
    "For investors, the bridge is simple: 2,145, less 140, less 40, equals 1,965. Nothing about the business has changed."
  );

  // ================= 9. Covenant
  s = content("B. Impact on Saher's results", "B  |  IMPACT ON SAHER'S RESULTS", "Covenant still met, but headroom falls by about a third");
  const cov = [
    ["5.23x → 4.79x", "Cover: EBITDA ÷ finance costs (410). Minimum 4.0x."],
    ["505 → 325", "Headroom: EBITDA could fall by 23.5% today, 16.5% on the IFRS 18 basis."],
    ["536 → 491", "Finance costs could rise by about 31% today, about 20% on the IFRS 18 basis."],
  ];
  cov.forEach((c, i) => {
    const x = 0.6 + i * 4.1;
    card(s, x, 1.75, 3.85, 2.3, C.background2, "Covenant stat " + (i + 1));
    s.addText(c[0], { x: x + 0.2, y: 1.9, w: 3.45, h: 0.85, fontFace: "Cambria", fontSize: 32, bold: true, color: i === 0 ? HEX.amber : HEX.green, isTextBox: true, margin: 0 });
    s.addText(c[1], { x: x + 0.2, y: 2.8, w: 3.45, h: 1.15, fontSize: 15, color: C.text1, valign: "top", isTextBox: true, margin: 0 });
  });
  card(s, 0.6, 4.3, 5.95, 2.2, C.text2, "Preferred option");
  s.addText([
    { text: "Preferred: amend the definition", options: { bold: true, color: C.accent2, fontSize: 17, breakLine: true } },
    { text: "Define covenant EBITDA on the IFRS 18 basis with a reset multiple (about 3.66x is equivalent on FY2026 figures). One set of numbers for the bank, investors and the accounts.", options: { color: C.background1, fontSize: 17 } },
  ], { x: 0.85, y: 4.4, w: 5.5, h: 2.0, valign: "top", isTextBox: true, margin: 0 });
  card(s, 6.75, 4.3, 5.95, 2.2, C.background2, "Fallback option");
  s.addText([
    { text: "Fallback: frozen GAAP", options: { bold: true, color: C.text2, fontSize: 17, breakLine: true } },
    { text: "Ratio unchanged, but we produce an IAS 1-basis EBITDA for the bank indefinitely. Testing dates and definitions come from the agreement, which we are reviewing.", options: { color: C.text1, fontSize: 17 } },
  ], { x: 7.0, y: 4.4, w: 5.5, h: 2.0, valign: "top", isTextBox: true, margin: 0 });
  source(s, "Case facts (covenant ≥ 4x); FY2026 figures; calculations in CFO paper §8.3 and template 'Covenant' sheet");
  s.addNotes(
    "[About 1.5 minutes] The covenant requires EBITDA of at least four times finance costs. On FY2026 numbers, cover falls from 5.23 to 4.79 times if the lower EBITDA applies. We remain compliant. But headroom shrinks: EBITDA could fall by 23.5 percent before a breach today, and by only 16.5 percent on the new basis. Put another way, finance costs could rise by about 20 percent rather than 31 percent. " +
    "Whether this happens depends on the wording of the loan agreement, which we are reviewing: how EBITDA and finance costs are defined, how often the covenant is tested, and whether there is a frozen-GAAP clause. If testing is quarterly, the first affected test could be September 2027. " +
    "Our preferred outcome is to amend the definition to the IFRS 18 basis with the multiple reset, around 3.66 times on FY2026 figures, so that the economics do not change and we keep one set of numbers. Frozen GAAP is the fallback. We ask the Committee to support an early approach to the lender."
  );

  // ================= 10. MPMs
  s = content("B. Impact on Saher's results", "B  |  IMPACT ON SAHER'S RESULTS", "Investor measures move inside the financial statements");
  card(s, 0.6, 1.75, 5.95, 3.45, C.background2, "EBITDA card");
  circleIcon(s, I.chart, 0.85, 1.95, 0.8, HEX.green);
  s.addText("EBITDA (IFRS 18 basis)", { x: 1.8, y: 2.05, w: 4.6, h: 0.6, fontFace: "Cambria", fontSize: 20, bold: true, color: C.text2, valign: "middle", isTextBox: true, margin: 0 });
  s.addText("Not an MPM if defined as operating profit before depreciation, amortisation and IAS 36 impairments. The definition must add back impairments in any year they arise, or it stops qualifying.", { x: 0.85, y: 2.95, w: 5.5, h: 2.1, fontSize: 17, color: C.text1, valign: "top", isTextBox: true, margin: 0 });
  card(s, 6.75, 1.75, 5.95, 3.45, C.background2, "Adjusted PAT card");
  circleIcon(s, I.file, 7.0, 1.95, 0.8, HEX.amber);
  s.addText("Adjusted profit after tax: 1,038.7", { x: 7.95, y: 2.05, w: 4.6, h: 0.6, fontFace: "Cambria", fontSize: 20, bold: true, color: C.text2, valign: "middle", isTextBox: true, margin: 0 });
  s.addText("An MPM: note with purpose, calculation, reconciliation to profit (1,060 − 30 + 8.7 tax at an assumed 29%). Vehicle disposals recur every year, so the label must not mislead. Default recommendation: stop publishing it.", { x: 7.0, y: 2.95, w: 5.5, h: 2.1, fontSize: 17, color: C.text1, valign: "top", isTextBox: true, margin: 0 });
  card(s, 0.6, 5.4, 12.1, 1.1, C.text2, "Assurance banner");
  s.addText([
    { text: "Oversight point: ", options: { bold: true, color: C.accent2 } },
    { text: "any subtotal used in briefings is presumed to be an MPM. MPM notes sit in the annual statements and every quarterly report, so they fall within audit and review scope.", options: { color: C.background1 } },
  ], { x: 0.85, y: 5.45, w: 11.6, h: 1.0, fontSize: 16, valign: "middle", isTextBox: true, margin: 0 });
  source(s, "IFRS 18.117–120, 122–124, 118(b), B141; IAS 34.16A(m)");
  s.addNotes(
    "[About 1.5 minutes] This is the change most relevant to the Committee's oversight role. A management-defined performance measure is a subtotal we use in public, outside the financial statements, to show management's view of performance. If we use a subtotal in investor briefings, it is presumed to be one. " +
    "Each such measure must be explained, calculated, reconciled to an IFRS subtotal and tax-effected in a single note, in the annual statements and in every quarterly report. So these numbers come inside the audit and the interim review. " +
    "EBITDA can stay outside these rules if we define it on the IFRS 18 basis, as on the previous slide, and remember to add back any impairments. " +
    "Adjusted profit after tax is different. It is an MPM. It would be 1,038.7: profit of 1,060, less the 30 vehicle gain, plus 8.7 of tax at an assumed 29 percent, or 1,041.1 if the 8 percent super tax is included in the statutory rate. But we sell vehicles every year, so presenting that gain as something to strip out is hard to justify. Management's default is to stop publishing it; the CFO will decide by 30 June 2027."
  );

  // ================= 11. Cash flow
  s = content("B. Impact on Saher's results", "B  |  IMPACT ON SAHER'S RESULTS", "Operating cash flow rises by 220; cash is unchanged");
  s.addChart(pres.charts.BAR, [
    { name: "Change", labels: ["Operating", "Investing", "Financing", "Net cash"], values: [220, 175, -395, 0] },
  ], {
    x: 0.6, y: 1.65, w: 6.9, h: 4.9, barDir: "col", barGapWidthPct: 70,
    chartColors: [HEX.green], invertedColors: [HEX.red], showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: "+#,##0;-#,##0;0",
    dataLabelFontSize: 14, dataLabelColor: "1B2B26", dataLabelFontFace: "+mn-lt", showLegend: false,
    catAxisLabelFontSize: 14, catAxisLabelColor: "1B2B26", catAxisLabelFontFace: "+mn-lt", catAxisLabelPos: "low",
    valAxisHidden: true, valGridLine: { style: "none" }, catGridLine: { style: "none" },
    valAxisMinVal: -500, valAxisMaxVal: 300,
    showTitle: true, title: "Change by section, Rs million, FY2026", titleFontSize: 14, titleColor: "1B2B26", titleFontFace: "+mn-lt",
    objectName: "Cash flow change chart",
  });
  card(s, 7.8, 1.65, 4.9, 4.9, C.background2, "Cash flow rules card");
  s.addText([
    { text: "What changes", options: { bold: true, fontFace: "Cambria", fontSize: 20, color: C.text2, breakLine: true } },
    { text: "Indirect method starts from operating profit, not profit before tax", options: { bullet: true, breakLine: true } },
    { text: "Interest paid 395 → financing", options: { bullet: true, breakLine: true } },
    { text: "Interest received 135 and dividends received 40 → investing", options: { bullet: true, breakLine: true } },
    { text: "Dividends paid 300 stay in financing", options: { bullet: true, breakLine: true } },
    { text: "The old choice of classification is removed", options: { bullet: true } },
  ], { x: 8.05, y: 1.85, w: 4.45, h: 4.5, fontSize: 15, color: C.text1, valign: "top", paraSpaceAfter: 6, isTextBox: true, margin: 0 });
  source(s, "IAS 7.18(b), 31, 33A, 34A (as amended by IFRS 18); IAS 7.33–34 deleted; FY2026 case figures");
  s.addNotes(
    "[About 1 minute] IFRS 18 also amends IAS 7. Our indirect cash flow reconciliation will start from operating profit instead of profit before tax. " +
    "More visibly, the classification of interest and dividends is fixed for companies like us. Interest paid, 395, moves from operating to financing. Interest received, 135, and dividends received, 40, move from operating to investing. Dividends paid stay in financing. The old choice is removed. " +
    "The effect is that reported operating cash flow rises by 220, investing rises by 175 and financing falls by 395. Net cash does not change. " +
    "Any analyst or lender ratio built on operating cash flow will improve mechanically, and we should explain that rather than present it as an improvement in performance."
  );

  // ================= 12. Disclosures and quarterly
  s = content("B. Impact on Saher's results", "B  |  IMPACT ON SAHER'S RESULTS", "New disclosures arrive first in the quarterly reports");
  const disc = [
    [I.file, "Annual reconciliation", "Each FY2027 profit or loss line, IAS 1 to IFRS 18, in the FY2028 annual report.", "IFRS 18.C3"],
    [I.cal, "First-year quarters", "New headings and subtotals from Q1 FY2028, plus line-by-line reconciliations of each comparative quarter and year-to-date.", "IFRS 18.C4–C5"],
    [I.layers, "Expenses by nature", "One note: depreciation 280, amortisation 20, employee benefits 1,150, impairments nil, write-downs 45, split by function line.", "IFRS 18.82(b), 83"],
    [I.scale, "MPM note", "Annual and every quarter; reconciliation and tax effect for each measure.", "IFRS 18.122–123; IAS 34.16A(m)"],
  ];
  disc.forEach((d, i) => {
    const x = 0.6 + (i % 2) * 6.15;
    const y = 1.7 + Math.floor(i / 2) * 2.5;
    card(s, x, y, 5.95, 2.3, C.background2, "Disclosure " + (i + 1));
    circleIcon(s, d[0], x + 0.25, y + 0.25, 0.75, i < 2 ? HEX.amber : HEX.green);
    s.addText(d[1], { x: x + 1.2, y: y + 0.3, w: 4.5, h: 0.6, fontFace: "Cambria", fontSize: 19, bold: true, color: C.text2, valign: "middle", isTextBox: true, margin: 0 });
    s.addText(d[2], { x: x + 1.2, y: y + 0.9, w: 4.55, h: 1.05, fontSize: 14, color: C.text1, valign: "top", isTextBox: true, margin: 0 });
    s.addText(d[3], { x: x + 1.2, y: y + 1.92, w: 4.55, h: 0.3, fontSize: 11, italic: true, color: C.accent3, isTextBox: true, margin: 0 });
  });
  source(s, "IFRS 18.82(b), 83, 122–123, C3–C5; IAS 34.16A(m); case facts for expense totals");
  s.addNotes(
    "[About 1 minute] Four new disclosures matter. In the first annual report, a reconciliation of every FY2027 profit or loss line from IAS 1 to IFRS 18. " +
    "In the first year's quarterly reports, which come first, the new headings and subtotals from the very first quarter, plus a line-by-line reconciliation for each comparative quarter and year-to-date period. This is the tightest deadline in the project. " +
    "Because we present expenses by function, a single note showing depreciation, amortisation, employee benefits, impairments and inventory write-downs, and how much of each sits in cost of sales, distribution and admin. We know the totals today but not the split, so our ledger needs new tagging. " +
    "And the MPM note, annually and every quarter. The implementation manual and its Excel template cover each of these, with checks."
  );

  // ================= 13. Decisions
  pres.addSection({ title: "C. Decisions required" });
  s = content("C. Decisions required", "C  |  DECISIONS REQUIRED FROM THE AUDIT COMMITTEE", "Five decisions for the Committee");
  const dec = [
    ["1", "Endorse: adopt on the mandatory date", "First IFRS 18 annual report: year ending 30 June 2028. No early adoption.", "This meeting"],
    ["2", "Endorse: EBITDA on the IFRS 18 basis", "Operating profit before D&A and IAS 36 impairments; bridge 2,145 → 1,965 at the April 2027 investor briefing.", "This meeting"],
    ["3", "Support: early approach to the lender", "Seek an IFRS 18-basis covenant with a reset multiple; frozen GAAP as fallback. Headroom on both bases reported monthly until agreed.", "This meeting; letter by 31 Mar 2027"],
    ["4", "Approve: classification policy paper", "WPPF/WWF, scrap sales, T-bills, labels; agreed with the external auditor by 31 Mar 2027.", "Next meeting (Q4 FY2027)"],
    ["5", "Agree: MPM oversight arrangements", "Committee reviews the MPM note and investor-material tie-out each quarter; receives the CFO's Adjusted PAT decision; agrees auditor scope for the transition.", "This meeting; Adjusted PAT by 30 Jun 2027"],
  ];
  const tr = [[
    { text: "#", options: { bold: true, color: "FFFFFF", fill: { color: HEX.green }, align: "center" } },
    { text: "Decision", options: { bold: true, color: "FFFFFF", fill: { color: HEX.green } } },
    { text: "What it means", options: { bold: true, color: "FFFFFF", fill: { color: HEX.green } } },
    { text: "When", options: { bold: true, color: "FFFFFF", fill: { color: HEX.green } } },
  ]];
  dec.forEach((d) => tr.push([
    { text: d[0], options: { bold: true, color: HEX.amber, align: "center", fontSize: 20, fontFace: "Cambria" } },
    { text: d[1], options: { bold: true, color: HEX.green } },
    { text: d[2] },
    { text: d[3] },
  ]));
  s.addTable(tr, { x: 0.6, y: 1.65, w: 12.1, colW: [0.6, 3.4, 5.6, 2.5], fontSize: 14, fontFace: "Calibri", color: "1B2B26", valign: "middle", border: { type: "solid", pt: 0.5, color: "D0D7D3" }, rowH: [0.4, 0.85, 0.85, 0.95, 0.85, 1.05], objectName: "Decisions table" });
  source(s, "CFO paper §9, recommendations 1, 3, 4, 2, 5 and 8; manual §2.2 and §10");
  s.addNotes(
    "[About 2.5 minutes] These are the five decisions. Three we ask you to take at this meeting, one comes back at the next meeting, and one sets up ongoing oversight. " +
    "One: endorse adopting IFRS 18 on the mandatory date, so our first IFRS 18 annual report is for the year ending 30 June 2028, with no early adoption. " +
    "Two: endorse redefining EBITDA on the IFRS 18 basis, operating profit before depreciation, amortisation and impairments, and presenting the bridge from 2,145 to 1,965 at the April 2027 briefing. " +
    "Three: support management in approaching the lender now. Our preferred outcome is a covenant defined on the IFRS 18 basis with the multiple reset; frozen GAAP is the fallback. Until it is agreed, treasury will report headroom on both bases every month. " +
    "Four: approve the classification policy paper, covering WPPF and WWF, scrap sales, T-bills and labels. We will agree it with the auditor by 31 March and bring it to the next meeting. " +
    "Five: agree how the Committee will oversee management-defined performance measures. We propose that the Committee reviews the MPM note and the tie-out to investor materials every quarter, receives the CFO's decision on Adjusted profit after tax by 30 June, and agrees the auditor's scope for the transition. " +
    "Are there questions before I move to risks?"
  );

  // ================= 14. Risks
  pres.addSection({ title: "D. Key risks and next steps" });
  s = content("D. Key risks and next steps", "D  |  KEY RISKS AND NEXT STEPS", "The main risk is timing, not technical difficulty");
  const risk = [
    ["Comparative-year data gaps (FY2027 already running)", "High", "Account tags and cash codes in place by 28 Feb 2027; parallel close for 9M FY2027"],
    ["Covenant headroom and definitions", "High", "Lender letter by 31 Mar 2027; monthly headroom on both bases"],
    ["First-year quarterly reconciliations late or wrong", "Medium", "Dry runs of Q1 and H1 FY2027 by 15 Apr 2027; template checks"],
    ["Investor confusion as the EBITDA series breaks", "Medium", "Bridge at April 2027 briefing, ahead of first IFRS 18 quarter"],
    ["MPM errors now inside audit scope", "Medium", "Single tie-out control; CFO sign-off; Committee review each quarter"],
    ["Disagreement with auditor on judgements", "Medium", "Policy paper agreed by 31 Mar 2027"],
    ["Taxes treated as levies, not income tax (ICAP)", "Medium", "Tax team confirms by 31 Mar 2027; template levy test; track IASB project"],
  ];
  const rt = [[
    { text: "Risk", options: { bold: true, color: "FFFFFF", fill: { color: HEX.green } } },
    { text: "Rating", options: { bold: true, color: "FFFFFF", fill: { color: HEX.green }, align: "center" } },
    { text: "Mitigation", options: { bold: true, color: "FFFFFF", fill: { color: HEX.green } } },
  ]];
  risk.forEach((r) => rt.push([
    { text: r[0], options: { bold: true, color: HEX.green } },
    { text: r[1], options: { bold: true, color: "FFFFFF", align: "center", fill: { color: r[1] === "High" ? HEX.red : HEX.amber } } },
    { text: r[2] },
  ]));
  s.addTable(rt, { x: 0.6, y: 1.65, w: 12.1, colW: [4.6, 1.3, 6.2], fontSize: 13, fontFace: "Calibri", color: "1B2B26", valign: "middle", border: { type: "solid", pt: 0.5, color: "D0D7D3" }, rowH: [0.4, 0.64, 0.64, 0.64, 0.64, 0.64, 0.64, 0.64], objectName: "Risk table" });
  source(s, "CFO paper §§4, 5.5, 8–9; manual §§2, 3.2, 9–10; ICAP ASB (2024) levy guidance; IFRS 18.67. Ratings are management's assessment");
  s.addNotes(
    "[About 1 minute] We rate two risks as high. The first is data: FY2027 is already running, and if we do not tag accounts and separate interest and dividend cash flows by the end of February, we will be rebuilding the comparative from estimates. The second is the covenant: headroom shrinks and definitions are uncertain, so we want the lender engaged by the end of March. " +
    "Five risks are medium. The first-year quarterly reconciliations are new and on a tight deadline, so we will dry-run the first two quarters of FY2027 by mid-April. Investors may be confused when the EBITDA series breaks, so we will brief them early. MPM numbers now fall inside audit scope, so a single tie-out control and your quarterly review matter. And we could disagree with the auditor on judgements such as WPPF and WWF, which the policy paper is designed to settle early. Finally, a Pakistan-specific point: ICAP guidance treats final taxes, and part of minimum tax, as levies rather than income tax. Under IFRS 18 a levy cannot sit in the income taxes category, so it would probably reduce operating profit and EBITDA. Our exposure looks small, mainly final tax on dividends, but the tax team will confirm by the end of March, and the IASB may still amend the rule. " +
    "These ratings are management's assessment; we welcome the Committee's challenge."
  );

  // ================= 15. Next steps
  s = content("D. Key risks and next steps", "D  |  KEY RISKS AND NEXT STEPS", "Next steps to the first IFRS 18 report");
  const steps = [
    ["Jan 2027", "CFO decisions; Committee briefing"],
    ["Feb 2027", "Accounts tagged; cash codes; data capture"],
    ["Mar 2027", "Policy paper agreed; lender letter"],
    ["Apr 2027", "Investor bridge; Q1 and H1 FY2027 dry runs"],
    ["Jun 2027", "Staff trained; Adjusted PAT decided"],
    ["Sep 2027", "Committee reviews FY2027 restatement"],
    ["Oct 2027", "Q1 FY2028: first IFRS 18 report"],
    ["Sep 2028", "FY2028: first IFRS 18 annual report"],
  ];
  steps.forEach((st, i) => {
    const x = 0.6 + (i % 4) * 3.05;
    const y = 1.75 + Math.floor(i / 4) * 2.45;
    const fill = i >= 6 ? HEX.amber : HEX.green;
    s.addShape(pres.shapes.CHEVRON, { x, y, w: 2.85, h: 0.8, fill: { color: fill }, line: { color: fill }, objectName: "Step chevron " + (i + 1) });
    s.addText(st[0], { x: x + 0.35, y, w: 2.2, h: 0.8, fontSize: 17, bold: true, color: "FFFFFF", align: "center", valign: "middle", isTextBox: true, margin: 0 });
    s.addText(st[1], { x, y: y + 0.95, w: 2.75, h: 1.1, fontSize: 15, color: C.text1, valign: "top", isTextBox: true, margin: 0 });
  });
  source(s, "Manual §2.2 work plan and §10 checklist; CFO paper §9");
  s.addNotes(
    "[About 1 minute] To close, the plan in eight steps. In January, the CFO decisions and today's briefing. In February, every ledger account tagged with its category, and separate cash-book codes for interest and dividends. In March, the policy paper agreed with the auditor and the letter to the lender. " +
    "In April, the EBITDA bridge at the investor briefing and dry runs of the first two FY2027 quarters. By June, staff trained and a decision on Adjusted profit after tax. " +
    "In September 2027, we bring the restated FY2027 and the format of the first IFRS 18 quarterly report back to this Committee. Then in October 2027 we publish Q1 FY2028, our first IFRS 18 report, and the first IFRS 18 annual report follows for the year ending 30 June 2028. " +
    "Thank you. I am happy to take questions."
  );

  // ================= 16. Sources
  s = content("D. Key risks and next steps", "SOURCES AND LIMITATIONS", "Sources used, and what we could not verify");
  card(s, 0.6, 1.7, 6.0, 3.6, C.background2, "Sources card");
  s.addText([
    { text: "Primary sources", options: { bold: true, fontFace: "Cambria", fontSize: 18, color: C.text2, breakLine: true } },
    { text: "IFRS 18 (IASB, April 2024), incl. Appendix C and amendments to IAS 7 and IAS 34; text read in Commission Regulation (EU) 2026/338", options: { bullet: true, breakLine: true } },
    { text: "SECP S.R.O. 2444(I)/2025, 12 Dec 2025 (original)", options: { bullet: true, breakLine: true } },
    { text: "ICAP Reports of the Boards 2025, pp. 162–163", options: { bullet: true, breakLine: true } },
    { text: "IFRS Foundation Pakistan profile (2024); IASB news release, 9 Apr 2024", options: { bullet: true } },
  ], { x: 0.85, y: 1.9, w: 5.5, h: 3.2, fontSize: 15, color: C.text1, valign: "top", paraSpaceAfter: 6, isTextBox: true, margin: 0 });
  card(s, 6.8, 1.7, 5.9, 3.6, C.background2, "Limitations card");
  s.addText([
    { text: "Not verified", options: { bold: true, fontFace: "Cambria", fontSize: 18, color: C.text2, breakLine: true } },
    { text: "Loan agreement definitions and testing dates", options: { bullet: true, breakLine: true } },
    { text: "Tax rate on the vehicle gain (29% assumed; 37% with super tax)", options: { bullet: true, breakLine: true } },
    { text: "Split of specified expenses by function line", options: { bullet: true, breakLine: true } },
    { text: "Whether SECP would accept early application", options: { bullet: true, breakLine: true } },
    { text: "Whether any part of the 450 tax charge is a levy", options: { bullet: true, breakLine: true } },
    { text: "ICAP and IASB pages read via a summarising tool", options: { bullet: true } },
  ], { x: 7.05, y: 1.9, w: 5.4, h: 3.2, fontSize: 15, color: C.text1, valign: "top", paraSpaceAfter: 6, isTextBox: true, margin: 0 });
  card(s, 0.6, 5.5, 12.1, 1.0, C.text2, "Method banner");
  s.addText([
    { text: "Method: ", options: { bold: true, color: C.accent2 } },
    { text: "every paragraph cited in this deck was checked against the standard's text; figures agree with the CFO paper and implementation manual.", options: { color: C.background1 } },
  ], { x: 0.85, y: 5.55, w: 11.6, h: 0.9, fontSize: 16, valign: "middle", isTextBox: true, margin: 0 });
  source(s, "Full reference lists: CFO paper and implementation manual");
  s.addNotes(
    "[Reference only; not presented] This slide records the sources behind the deck. IFRS 18 itself sits behind a subscription on the IFRS Foundation website, so the text was read paragraph by paragraph in the copy published in the EU Official Journal. The SECP notification was read in its original form. " +
    "The items on the right could not be verified and are either assumptions or depend on documents we have not yet reviewed, chiefly the loan agreement. Full reference lists are in the CFO paper and the implementation manual."
  );

  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("Wrote " + OUT);
})();

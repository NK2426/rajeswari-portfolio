"""
Generates the downloadable resume and cover letter for the portfolio site.

    python scripts/generate_docs.py

Writes public/Rajeswari_Govindhan_Resume.pdf and
public/Rajeswari_Govindhan_Cover_Letter.pdf. Keep the wording in step with
lib/content.ts when either changes. Uses only built-in PDF fonts, so avoid
characters outside Latin-1 (for example the rupee sign or arrows).
"""
from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import (HRFlowable, KeepTogether, ListFlowable, ListItem,
                                Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle)

OUT = Path(__file__).resolve().parent.parent / "public"

NAVY = colors.HexColor("#0b1730")
TEAL = colors.HexColor("#0f8f80")
GREY = colors.HexColor("#4a5568")
LIGHT = colors.HexColor("#e6f4f1")

NAME = "Rajeswari Govindhan"
EMAIL = "g.rajiindhu@gmail.com"
LINKEDIN = "linkedin.com/in/rajeswari-govindhan-0370a937"
SITE = "rajeswari-govindan-portfolio.netlify.app"

base = dict(fontName="Helvetica", fontSize=9.6, leading=13.4, textColor=colors.black)
S = {
    "name": ParagraphStyle("name", fontName="Helvetica-Bold", fontSize=24, leading=28, textColor=NAVY),
    "tag": ParagraphStyle("tag", fontName="Helvetica-Bold", fontSize=10.5, leading=14, textColor=TEAL),
    "contact": ParagraphStyle("contact", fontName="Helvetica", fontSize=8.8, leading=12, textColor=GREY),
    "h": ParagraphStyle("h", fontName="Helvetica-Bold", fontSize=10.5, leading=14, textColor=NAVY, spaceBefore=9, spaceAfter=2),
    "body": ParagraphStyle("body", **base),
    "role": ParagraphStyle("role", fontName="Helvetica-Bold", fontSize=10, leading=13, textColor=NAVY),
    "org": ParagraphStyle("org", fontName="Helvetica", fontSize=9, leading=12, textColor=GREY),
    "date": ParagraphStyle("date", fontName="Helvetica-Bold", fontSize=8.8, leading=13, textColor=TEAL, alignment=2),
    "bullet": ParagraphStyle("bullet", **{**base, "fontSize": 9.4, "leading": 12.8}),
    "cell_h": ParagraphStyle("cell_h", fontName="Helvetica-Bold", fontSize=9, leading=12, textColor=TEAL),
    "cell": ParagraphStyle("cell", fontName="Helvetica", fontSize=8.8, leading=12, textColor=colors.black),
    "letter": ParagraphStyle("letter", **{**base, "fontSize": 10.2, "leading": 15, "spaceAfter": 9, "alignment": TA_LEFT}),
}


def header(story, subtitle):
    story.append(Paragraph(NAME.upper(), S["name"]))
    story.append(Paragraph(subtitle, S["tag"]))
    story.append(Spacer(1, 3))
    story.append(Paragraph(
        f'Dindigul, Tamil Nadu, India &nbsp;|&nbsp; <a href="mailto:{EMAIL}" color="#0f8f80">{EMAIL}</a>'
        f' &nbsp;|&nbsp; <a href="https://www.{LINKEDIN}" color="#0f8f80">{LINKEDIN}</a>'
        f' &nbsp;|&nbsp; <a href="https://{SITE}" color="#0f8f80">{SITE}</a>', S["contact"]))
    story.append(Spacer(1, 6))
    story.append(HRFlowable(width="100%", thickness=2, color=TEAL, spaceAfter=4))


def section(story, title):
    story.append(Paragraph(title.upper(), S["h"]))
    story.append(HRFlowable(width="100%", thickness=0.6, color=colors.HexColor("#c9d6df"), spaceAfter=4))


def bullets(items):
    return ListFlowable(
        [ListItem(Paragraph(t, S["bullet"]), leftIndent=10, value="\u2022") for t in items],
        bulletType="bullet", start="\u2022", bulletFontSize=9, leftIndent=10, bulletColor=TEAL)


def job(title, org, dates, items):
    head = Table([[Paragraph(title, S["role"]), Paragraph(dates, S["date"])]], colWidths=["72%", "28%"])
    head.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "BOTTOM"), ("LEFTPADDING", (0, 0), (-1, -1), 0),
                              ("RIGHTPADDING", (0, 0), (-1, -1), 0), ("BOTTOMPADDING", (0, 0), (-1, -1), 0)]))
    return KeepTogether([head, Paragraph(org, S["org"]), Spacer(1, 2), bullets(items), Spacer(1, 6)])


def footer(canvas, doc):
    canvas.saveState()
    canvas.setFont("Helvetica", 7.5)
    canvas.setFillColor(GREY)
    canvas.drawRightString(A4[0] - 16 * mm, 10 * mm, f"{NAME}  |  page {doc.page}")
    canvas.restoreState()


def resume():
    doc = SimpleDocTemplate(str(OUT / "Rajeswari_Govindhan_Resume.pdf"), pagesize=A4,
                            leftMargin=16 * mm, rightMargin=16 * mm, topMargin=14 * mm, bottomMargin=16 * mm,
                            title=f"{NAME} - Resume", author=NAME,
                            subject="Finance and accounts, financial reporting, budget and cost tracking, project coordination")
    st = []
    header(st, "Finance &amp; Accounts &nbsp;|&nbsp; Financial Reporting &nbsp;|&nbsp; Budget &amp; Cost Tracking &nbsp;|&nbsp; Project Coordination")

    section(st, "Professional profile")
    st.append(Paragraph(
        "Finance, accounts and business operations professional with 20+ years of experience across accounting, financial "
        "administration, budgeting, procurement, project coordination, statutory and government compliance, and corporate "
        "operations. Hands-on experience in cash book and ledger maintenance, payment and receipt processing, purchase orders, "
        "quotation review and verification, invoice controls, budget monitoring, month-end closing support, accruals, "
        "reconciliations, fund utilisation and financial reporting. Experienced in coordinating purchase and sales invoice "
        "reporting with Special Economic Zone (SEZ) authorities, government-office submissions, periodic tax reports and licence "
        "applications/renewals. Also brings facilities and housekeeping oversight, employee benefits administration, training "
        "coordination, global team collaboration and CSR programme budget coordination. Known for structured documentation, "
        "stakeholder communication, analytical follow-through and reliable execution.", S["body"]))

    section(st, "Areas of expertise")
    comp = [
        ("Finance and accounts", "Accounting and financial administration; cash book and ledger maintenance; payment and "
         "receipt processing; month-end closing support; accruals and account reconciliations; fund utilisation and "
         "financial reporting; audit documentation"),
        ("Budgets and procurement", "Budgeting, cost tracking and expenditure monitoring; purchase orders and procurement "
         "coordination; quotation sourcing, review and verification; vendor and stakeholder management"),
        ("Compliance", "Purchase/sales invoices and SEZ reporting; periodic tax reports and statutory compliance coordination; "
         "licence applications and renewals"),
        ("Operations", "Facilities, housekeeping and office maintenance; training and cross-cultural team coordination; CSR "
         "activity and budget coordination"),
        ("Systems and tools", "Tally ERP 9, Microsoft Excel, Microsoft PowerPoint, UKG, HiBob, IBM Cognos, Salesforce, Team "
         "Tailor, applicant tracking systems (ATS), HR/payroll and government compliance portals"),
    ]
    rows = [[Paragraph(a, S["cell_h"]), Paragraph(b, S["cell"])] for a, b in comp]
    t = Table(rows, colWidths=["30%", "70%"])
    t.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"), ("BACKGROUND", (0, 0), (0, -1), LIGHT),
                           ("LINEBELOW", (0, 0), (-1, -2), 0.4, colors.HexColor("#d5e3df")),
                           ("TOPPADDING", (0, 0), (-1, -1), 4), ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
                           ("LEFTPADDING", (0, 0), (-1, -1), 6)]))
    st.append(t)

    section(st, "Professional experience")
    st.append(job("People Operations Specialist",
                  "CliniSys India Private Limited (formerly Atlas Development Corporation)", "May 2012 - Present", [
        "Progressive responsibilities across finance and accounts administration, procurement, statutory and SEZ compliance, "
        "facilities and office administration, employee services and global team coordination.",
        "<b>Finance and accounts administration:</b> maintained cash book and ledger records; coordinated payment and receipt "
        "processes, supporting documentation and follow-up to ensure accurate and timely transaction processing.",
        "<b>Procurement and budget coordination:</b> coordinated procurement requirements, quotation collection, "
        "comparison/review and verification, purchase requisitions and purchase order processes; monitored administrative "
        "budgets, vendor documentation, purchases and related payments.",
        "<b>Invoices, SEZ and statutory reporting:</b> coordinated purchase and sales invoice documentation and periodic "
        "reporting to the Special Economic Zone (SEZ) office; prepared and followed up on required submissions to SEZ and "
        "other government departments. Coordinated monthly, quarterly and annual tax-report submissions with the relevant "
        "teams and maintained supporting records.",
        "<b>Government compliance and licences:</b> liaised with various government offices; coordinated licence "
        "applications, renewals and related documentation, statutory portal updates and compliance follow-ups; supported "
        "corporate documentation and company-name/acquisition transitions.",
        "<b>Training and global team collaboration:</b> coordinated training programmes, including soft-skills and other "
        "functional sessions; supported visiting global teams, cross-cultural collaboration, knowledge sharing and "
        "coordination with colleagues across locations; provided training and operational guidance to team members.",
        "<b>Employee engagement and CSR:</b> coordinated employee engagement and team-building activities; supported CSR "
        "initiatives including school visits, coordinating fund allocation, tracking activity-related spending against the "
        "approved purpose/budget and maintaining supporting records.",
        "<b>People operations and reporting:</b> supported employee lifecycle administration, benefits coordination, HRIS "
        "data maintenance and reporting; worked with internal stakeholders to maintain accurate records.",
        "<b>Facilities and corporate administration:</b> oversaw office administration, housekeeping, office maintenance, "
        "workplace services, suppliers and related operational requirements; coordinated employee insurance, benefits and "
        "welfare administration.",
    ]))
    st.append(job("Accountant", "Isha Outreach", "Sep 2010 - May 2012", [
        "Maintained day-to-day accounting entries, cash and fund-flow records, vouchers and supporting financial documents "
        "for funded and government-linked programmes; supported month-end closing activities, account reconciliations and "
        "accrual documentation, and organised records for review and audit.",
        "Coordinated with programme managers on budget proposals, programme-wise expenditure monitoring and "
        "budget-versus-actual reviews; tracked fund utilisation, prepared financial reporting inputs and supported audit "
        "preparation, programme administration and compliance documentation.",
    ]))
    st.append(job("Accountant and Project Coordination", "SWESTIC (community-development NGO)", "Oct 2007 - Sep 2010", [
        "Combined accounting and project coordination for approximately seven programmes covering tuberculosis, "
        "HIV/AIDS-related community services, women's self-help groups and community development.",
        "Monitored programme budgets, funding receipts, cash/fund flow and fund utilisation; maintained payroll records, "
        "quotations, bills and expenditure evidence. Supported month-end account reviews, reconciliations, accrual records "
        "and budget-versus-actual tracking; compiled programme financial information and audit records and coordinated "
        "follow-up with the director and field teams.",
        "Visited project locations and liaised with funders, government departments, hospitals and beneficiaries; followed "
        "up on programme activities, documentation, staff training and implementation progress, and supported stakeholder "
        "updates.",
    ]))
    st.append(job("Accountant", "Sivanandha Corporation", "Jun 2005 - Sep 2007", [
        "Maintained daybooks, cash and bank records, customer and supplier ledgers, collections, credit and repayment "
        "follow-up, payment records and profit-and-loss information; supported periodic account reconciliations and "
        "month-end financial closing for a steel-trading business serving 200+ customers.",
        "Handled salary and weekly wage records for employees and labourers; maintained inventory records, vouchers, bills "
        "and supporting documents, tracked expenses against business requirements, and assisted with audit and "
        "sales/service tax-related records.",
        "Introduced Tally-based accounting and stock records alongside manual controls; supported more consistent "
        "transaction and inventory tracking, and coordinated custom steel-cutting orders from customer specifications "
        "through production and dispatch verification.",
    ]))

    section(st, "Education and professional learning")
    st.append(bullets([
        "<b>MBA, Business Analytics</b> (pursuing) - Manipal University Jaipur",
        "<b>MBA, Human Resource Management</b> - Annamalai University",
        "<b>B.Sc., Mathematics</b> - Madurai Kamaraj University",
        "Know Your Numbers (Accounting, Finance and Taxation); Diploma in Cooperative Management; Diploma in Office "
        "Automation; Business English Certificate Vantage",
    ]))
    doc.build(st, onFirstPage=footer, onLaterPages=footer)


# Based on Nova_Finance_PMO_Cover_Letter.docx (14 December 2026), tightened: "Nova" corrected to Novo Nordisk,
# a name/contact header and date added, and the paragraphs about other organisations turned toward her own work.
# Lines starting with "## " are sub-headings; "- " lines are bullets. Plain ASCII for the built-in PDF fonts.
LETTER_DATE = "14 December 2026"
LETTER = [
    "I am writing to apply for the Associate Lead - Finance PMO position at Novo Nordisk. I bring more than 20 years of "
    "experience in finance and accounts, financial administration, fund management, reporting and organisational "
    "coordination, and I want to apply that experience in an organisation that brings together operational excellence "
    "and meaningful social impact.",

    "My career has been spent in organisations whose work matters beyond the balance sheet. At SWESTIC and Isha Outreach, "
    "I managed the accounts, budgets and fund utilisation of community-development and healthcare programmes, where the "
    "effective use of every rupee translated directly into services for communities. At CliniSys, a healthcare and "
    "life-sciences technology company whose laboratory informatics and diagnostic software support better healthcare "
    "outcomes, I handle finance and accounts administration, procurement, SEZ and statutory reporting, and CSR budget "
    "coordination.",

    "What draws me to Novo Nordisk is the opportunity to connect my professional experience with an organisation that "
    "values social responsibility and community development. Giving back to society through my work has always been one "
    "of the most meaningful parts of my career, and contributing through financial and operational responsibilities to "
    "initiatives that improve people's lives gives that work a greater sense of purpose.",

    "From a Finance PMO perspective, my experience in managing financial transactions, coordinating fund flows, supporting "
    "month-end closing, accruals and reconciliations, maintaining financial records and preparing reporting equips me to "
    "contribute directly to project financial management and organisational governance, particularly in:",

    "- Project budgeting, financial planning and expenditure monitoring",
    "- Financial tracking, fund-flow management and utilisation reporting",
    "- Coordination with project teams, funding agencies and other stakeholders",
    "- Financial documentation, compliance and reporting",
    "- Strengthening financial processes, accountability and operational efficiency",
    "- Supporting management with timely financial information for informed decision-making",

    "I see this role as more than a career move. It is a chance to apply my financial and administrative experience to a "
    "larger purpose, where effective financial management supports meaningful programmes and creates a positive "
    "difference in society.",

    "Thank you for your time and consideration. I look forward to contributing to Novo Nordisk's mission alongside your "
    "team, bringing my experience, commitment and collaborative approach to shared goals and positive social impact.",
]


PHONE = "+91 78069 98019"


def cover_letter():
    """Same structure as the Word letter (subject line, greeting, paragraphs, bullet list), with a name and
    contact header, in the portfolio's fonts and colours."""
    doc = SimpleDocTemplate(str(OUT / "Rajeswari_Govindhan_Cover_Letter.pdf"), pagesize=A4,
                            leftMargin=20 * mm, rightMargin=20 * mm, topMargin=18 * mm, bottomMargin=18 * mm,
                            title=f"{NAME} - Cover letter", author=NAME,
                            subject="Associate Lead - Finance PMO (349764), Novo Nordisk")
    st = [Paragraph(NAME.upper(), S["name"]),
          HRFlowable(width="100%", thickness=2, color=TEAL, spaceBefore=2, spaceAfter=8),
          Paragraph(f'Dindigul, Tamil Nadu, India &nbsp;|&nbsp; {PHONE} &nbsp;|&nbsp; '
                    f'<a href="mailto:{EMAIL}" color="#0f8f80">{EMAIL}</a>', S["letter"]),
          Paragraph(LETTER_DATE, S["letter"]),
          Paragraph("<b>Application for the Position of Associate Lead - Finance PMO (349764)</b>", S["letter"]),
          Paragraph("Dear Hiring Team,", S["letter"])]
    items = []
    for p in LETTER + [None]:
        if p is not None and p.startswith("- "):
            items.append(p[2:])
            continue
        if items:
            st.append(bullets(items))
            st.append(Spacer(1, 8))
            items = []
        if p is not None:
            st.append(Paragraph(p, S["letter"]))
    st.append(Paragraph(f"Yours sincerely,<br/>{NAME}", S["letter"]))
    doc.build(st)


if __name__ == "__main__":
    OUT.mkdir(exist_ok=True)
    resume()
    cover_letter()
    print("Wrote", *(p.name for p in OUT.glob("*.pdf")))

"""
Generates the downloadable resume and cover letter for the portfolio site.

    python scripts/generate_docs.py

Writes public/Rajeswari_Govindhan_Resume.pdf and
public/Rajeswari_Govindhan_Cover_Letter.pdf. Keep the wording in step with
lib/content.ts when either changes. Uses only built-in PDF fonts, so avoid
characters outside Latin-1 (for example the rupee sign or arrows).
"""
from datetime import date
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
        f'Open to roles in Bengaluru, India &nbsp;|&nbsp; <a href="mailto:{EMAIL}" color="#0f8f80">{EMAIL}</a>'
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
                            subject="Finance, project governance and analytics")
    st = []
    header(st, "Finance &nbsp;|&nbsp; Project Governance &nbsp;|&nbsp; Analytics &nbsp;&nbsp;-&nbsp;&nbsp; 20+ years")

    section(st, "Profile")
    st.append(Paragraph(
        "Finance and operations professional with over 20 years across accounting, budgeting, HR analytics and "
        "compensation. Seven years as an accountant managing budgets, reconciliations and internal audits, followed "
        "by more than fourteen years at CliniSys India leading HRIS reporting, the regional reward cycle, compliance "
        "audits and system improvements. Brings structure, reliable data and clear reporting that help leaders decide, "
        "and the cross-functional experience to keep programmes on track and within budget. Now seeking to apply these "
        "strengths to project management and financial oversight in Sustainability.", S["body"]))

    section(st, "Core competencies")
    comp = [
        ("Project management and governance", "Planning and tracking to fixed timelines, cross-functional coordination, "
         "compliance and audit readiness, documentation and SOPs, stakeholder management"),
        ("Financial oversight", "Budget proposals, expenditure monitoring against budget, reconciliations, "
         "internal audit, salary benchmarking, financial reporting"),
        ("Data and reporting", "Data collection and validation, HR and finance analytics, management reports, "
         "presenting insights to leaders and HR Business Partners"),
        ("Tools", "Advanced Excel, PowerPoint, IBM Cognos, UKG (UltiPro), HiBOB, Salesforce, ATS platforms, Tally ERP 9"),
    ]
    rows = [[Paragraph(a, S["cell_h"]), Paragraph(b, S["cell"])] for a, b in comp]
    t = Table(rows, colWidths=["30%", "70%"])
    t.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"), ("BACKGROUND", (0, 0), (0, -1), LIGHT),
                           ("LINEBELOW", (0, 0), (-1, -2), 0.4, colors.HexColor("#d5e3df")),
                           ("TOPPADDING", (0, 0), (-1, -1), 4), ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
                           ("LEFTPADDING", (0, 0), (-1, -1), 6)]))
    st.append(t)

    section(st, "Professional experience")
    st.append(job("HRIS and Compensation Manager", "CliniSys India Private Limited, Kolkata", "Jun 2021 - Present", [
        "Own HR analytics and reporting with a focus on people metrics and <b>finance analytics</b>, giving management "
        "reliable data for decisions.",
        "Lead the <b>regional annual reward cycle</b>: salary benchmarking, budget alignment and benefit renewals, "
        "delivered to a fixed timeline across the region.",
        "Run <b>regional compensation audits</b> and advise HR Business Partners on compensation policy and market trends.",
        "Analyse, recommend and implement system enhancements; train HR staff and managers on new systems and processes.",
        "Develop documentation procedures and guidelines that standardise HR operations; manage onboarding, retention, "
        "leave and separation in line with global policy adapted to local needs.",
    ]))
    st.append(job("Senior HR and Admin Executive", "CliniSys India Private Limited", "May 2019 - Jun 2021", [
        "Coordinated across departments during the <b>company acquisition</b>, keeping complex benefits programmes and "
        "records consistent.",
        "Supervised <b>ISO and SEZ audits</b> and maintained compliant documentation.",
        "Designed HR policies, training programmes and performance review processes linking individual goals to "
        "business objectives.",
    ]))
    st.append(job("HR and Admin Executive", "CliniSys India Private Limited", "May 2012 - Apr 2019", [
        "Managed <b>procurement, vendor relations and logistics</b> within budget constraints.",
        "Maintained comprehensive office documentation; led onboarding, engagement and recognition programmes.",
    ]))
    st.append(job("Accountant", "Isha Outreach (non-profit), Coimbatore", "Sep 2010 - May 2012", [
        "Developed <b>budget proposals with programme managers</b> and monitored expenditure against funding guidelines.",
        "Managed <b>internal audit</b> processes to ensure financial compliance.",
        "Prepared stakeholder financial reports highlighting key indicators for strategic decisions.",
    ]))
    st.append(job("Accountant", "SWESTIC, Dindigul", "Oct 2007 - Sep 2010", [
        "Performed financial reconciliations and ensured compliance with fiscal policies; oversaw office systems and "
        "staff recruitment.",
    ]))
    st.append(job("Accountant", "Sivanandha Corporation, Dindigul", "Jun 2005 - Sep 2007", [
        "Managed financial records, budgets and analysis; wrote standard operating procedures that improved reporting "
        "accuracy; trained junior accounting staff, reducing errors.",
    ]))

    section(st, "Education and certifications")
    st.append(bullets([
        "<b>MBA, Human Resource Management</b> - Annamalai University, Chidambaram",
        "<b>B.Sc. Mathematics</b> - Madurai Kamaraj University, Madurai",
        "<b>Know Your Numbers</b> (accounting, finance and taxation) - Accopedia, Coimbatore",
        "<b>Business English Certificate, Vantage</b> (Cambridge BEC)",
        "Diploma in Cooperative Management (DCM); Diploma in Office Automation (DOA); Tally ERP 9",
    ]))
    doc.build(st, onFirstPage=footer, onLaterPages=footer)


LETTER = [
    "When I read that this role exists to make sure projects, funds and decisions are visible, well organised and "
    "moving, I recognised the work I have done for twenty years. I am applying for the <b>Associate Lead - "
    "Sustainability</b> position in Bengaluru because it brings together what I do best: managing money carefully, "
    "turning data into decisions, and keeping cross-functional work on track.",

    "My career began in accounting. Over seven years at Sivanandha Corporation, SWESTIC and Isha Outreach, I managed "
    "financial records, budgets and reconciliations, ran internal audits and wrote standard operating procedures. At "
    "Isha Outreach, a non-profit, I built budget proposals with programme managers and tracked spending against funding "
    "guidelines - the same partnership with Programme Managers and finance that this role describes.",

    "For more than fourteen years at CliniSys India, I have grown from HR and administration into HRIS and compensation "
    "management. I lead the regional annual reward cycle, from salary benchmarking to benefit renewals; run regional "
    "compensation audits; supervised ISO and SEZ audits; and coordinated across departments during the company's "
    "acquisition. Today I own HR analytics and reporting with a focus on people and finance metrics, using IBM Cognos, "
    "UKG and advanced Excel to give management clear, reliable insight. I also write documentation procedures and train "
    "managers on new systems, so improvements last after they are rolled out.",

    "In the Sustainability team I would set up a simple, steady governance rhythm: weekly status and KPIs, a live risk "
    "register and decision log, month-end cost tracking and variance reporting, and concise decision papers that show "
    "leaders what they need to act on. I have not yet worked hands-on with SAP or Coupa, but I have learned every system "
    "my roles have required and trained others to use them, and I am keen to build that experience quickly.",

    "I would welcome the chance to discuss how I can help turn Sustainability priorities into delivery that stays on "
    f'track and within budget. My portfolio, with case studies and a 30-60-90 day plan, is at '
    f'<a href="https://{SITE}" color="#0f8f80">{SITE}</a>.',

    "Thank you for your time and consideration.",
]


def cover_letter():
    doc = SimpleDocTemplate(str(OUT / "Rajeswari_Govindhan_Cover_Letter.pdf"), pagesize=A4,
                            leftMargin=20 * mm, rightMargin=20 * mm, topMargin=16 * mm, bottomMargin=16 * mm,
                            title=f"{NAME} - Cover letter", author=NAME,
                            subject="Associate Lead - Sustainability, GBS Bengaluru")
    st = []
    header(st, "Finance &nbsp;|&nbsp; Project Governance &nbsp;|&nbsp; Analytics")
    st.append(Spacer(1, 6))
    st.append(Paragraph(date.today().strftime("%d %B %Y").lstrip("0"), S["letter"]))
    st.append(Paragraph("Hiring Team<br/>GBS Sustainability, Novo Nordisk<br/>Bengaluru, India", S["letter"]))
    st.append(Paragraph("<b>Re: Associate Lead - Sustainability (GBS, Bengaluru)</b>", S["letter"]))
    st.append(Paragraph("Dear Hiring Team,", S["letter"]))
    for p in LETTER:
        st.append(Paragraph(p, S["letter"]))
    st.append(Spacer(1, 4))
    st.append(Paragraph(f"Yours sincerely,<br/><br/><b>{NAME}</b>", S["letter"]))
    doc.build(st)


if __name__ == "__main__":
    OUT.mkdir(exist_ok=True)
    resume()
    cover_letter()
    print("Wrote", *(p.name for p in OUT.glob("*.pdf")))

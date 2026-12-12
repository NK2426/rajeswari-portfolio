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
        f'Chennai, India &nbsp;|&nbsp; <a href="mailto:{EMAIL}" color="#0f8f80">{EMAIL}</a>'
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
                            subject="Accounting, people operations, project coordination, HRIS and analytics")
    st = []
    header(st, "Accounting &nbsp;|&nbsp; People Operations &nbsp;|&nbsp; Project Coordination &nbsp;|&nbsp; HRIS &amp; Analytics")

    section(st, "Professional profile")
    st.append(Paragraph(
        "Versatile business operations professional with 20+ years of experience across accounting and finance "
        "administration, NGO programme coordination, HR and people operations, office and facilities management, "
        "compliance, procurement and HR systems. Experienced in managing day-to-day financial records, budgets, cash and "
        "fund flow, audit support, employee services, compensation reporting and stakeholder relationships. Progressed "
        "from hands-on accounting roles to cross-functional operational and HRIS responsibilities, collaborating with "
        "India, US and global teams. Known for structured documentation, practical problem-solving, dependable "
        "follow-through and adapting to changing organisational needs.", S["body"]))

    section(st, "Areas of expertise")
    comp = [
        ("Finance", "Accounting and financial controls; cash/fund flow, budgets and expenditure; payroll, wages and "
         "benefits; audits and record management"),
        ("Programmes and operations", "NGO project coordination; procurement, vendors and facilities; government "
         "portals, licences and compliance; process improvement and training"),
        ("People and data", "HR operations and employee lifecycle; recruitment and employee relations; HRIS, "
         "compensation analytics and reporting"),
        ("Systems", "Tally ERP 9, UKG, HiBob, IBM Cognos, Salesforce, applicant tracking systems (ATS), HR/payroll and "
         "government compliance portals"),
    ]
    rows = [[Paragraph(a, S["cell_h"]), Paragraph(b, S["cell"])] for a, b in comp]
    t = Table(rows, colWidths=["30%", "70%"])
    t.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"), ("BACKGROUND", (0, 0), (0, -1), LIGHT),
                           ("LINEBELOW", (0, 0), (-1, -2), 0.4, colors.HexColor("#d5e3df")),
                           ("TOPPADDING", (0, 0), (-1, -1), 4), ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
                           ("LEFTPADDING", (0, 0), (-1, -1), 6)]))
    st.append(t)

    section(st, "Professional experience")
    st.append(job("HR, Administration, HRIS and Compensation",
                  "CliniSys India Private Limited (formerly Atlas Development Corporation)", "May 2012 - Present", [
        "Progressive responsibilities in HR and administration, facilities, people operations, HRIS and compensation; "
        "most recently working in operations support and with US/global teams.",
        "<b>People operations:</b> supported end-to-end employee lifecycle activities including recruitment "
        "coordination, onboarding, employee records, leave, benefits, insurance, employee queries, performance review "
        "processes and separations.",
        "<b>HRIS and analytics:</b> maintained and reviewed employee data across UKG, HiBob and related platforms; "
        "supported reporting, compensation analysis, regional compensation audits, salary benchmarking and annual "
        "reward/benefit cycles.",
        "<b>Administration and facilities:</b> coordinated office operations, procurement, suppliers, housekeeping, "
        "workplace services and administrative budgets.",
        "<b>Compliance and corporate changes:</b> managed documentation and follow-up with government departments, "
        "licences, renewals, statutory portals and SEZ-related records; supported acquisition and company-name "
        "transitions.",
        "<b>Process and stakeholder coordination:</b> documented procedures, trained users, implemented system/process "
        "improvements and partnered with US and global colleagues to maintain data quality and complete actions on time.",
    ]))
    st.append(job("Accountant", "Isha Outreach / Isha Foundation", "Sep 2010 - May 2012", [
        "Handled daily accounting entries, cash and fund-flow records, supporting vouchers and financial documentation "
        "for funded and government-linked programmes.",
        "Worked with programme managers on budget proposals, expenditure monitoring, financial reporting and audit "
        "preparation; supported project staff administration and compliance.",
    ]))
    st.append(job("Accountant and Project Coordination", "SASTIK / SWESTIC (community-development NGO)",
                  "Oct 2007 - Sep 2010", [
        "Combined accounting with coordination of approximately seven programmes covering tuberculosis, "
        "HIV/AIDS-related community services, women's self-help groups and community development.",
        "Tracked project budgets, funding receipts, fund utilisation, payroll, quotations, expenditure evidence and "
        "audit records; coordinated programme requirements with the director and field teams.",
        "Visited project locations and liaised with funders, government departments, hospitals and beneficiaries; "
        "supported staff training, implementation follow-up and stakeholder reporting.",
    ]))
    st.append(job("Accountant", "Sivanandha Corporation", "Jun 2005 - Sep 2007", [
        "Managed daybooks, cash flow, customer and supplier ledgers, collections, credit and repayment follow-up, "
        "payments, profit-and-loss records and banking for a steel-trading business serving 200+ customers.",
        "Administered salary and weekly wage records for employees and labourers; maintained inventory, vouchers, bills, "
        "audit documentation and sales/service tax-related records.",
        "Introduced Tally-based accounting and stock records alongside manual controls; coordinated custom steel-cutting "
        "orders from customer specifications through production and dispatch verification.",
    ]))

    section(st, "Education and professional learning")
    st.append(bullets([
        "<b>MBA, Human Resource Management</b> - Annamalai University",
        "<b>B.Sc., Mathematics</b> - Madurai Kamaraj University",
        "Know Your Numbers (Accounting, Finance and Taxation); Diploma in Cooperative Management; Diploma in Office "
        "Automation; Business English Certificate Vantage",
    ]))
    doc.build(st, onFirstPage=footer, onLaterPages=footer)


# Word for word from Rajeswari_Govindhan_Employer_Connection_Cover_Letter.docx (dated 12 December 2026).
# Lines starting with "## " are sub-headings. Dashes and quotes are plain ASCII for the built-in PDF fonts.
LETTER_DATE = "12 December 2026"
LETTER = [
    "The strongest lesson from my career is that good operations depend on more than completing individual tasks. "
    "They depend on knowing where funds are going, what teams need, which commitments are outstanding and whether "
    "leaders can trust the information in front of them. That is why the Associate Lead - Finance PMO opportunity in "
    "Novo Nordisk's Sustainability team interests me. It brings together the financial discipline, project "
    "coordination, people management and operational follow-through that have shaped my career.",

    "I bring more than 20 years of experience across accounting, community programmes and business operations. My "
    "background is not limited to one function. I have managed financial records and payments, coordinated funded "
    "projects, supported procurement and audit processes, administered employee services and worked with global "
    "colleagues on HR systems and analytics. This breadth helps me understand how financial decisions affect people, "
    "suppliers, projects and delivery.",

    "## What I would bring to your team",

    "Financial ownership and practical controls. At Sivanandha Corporation, a steel-trading business, I managed "
    "daily accounts, cash and fund flow, customer and supplier ledgers, credit and collection follow-up, wages, "
    "inventory and audit records. I supported more than 200 customer accounts and introduced Tally-based accounting and "
    "stock records. The work required careful coordination between customer requirements, available stock, production "
    "activities, payments and documentation. It taught me to see both the numbers and the operations behind them.",

    "Project coordination and responsible fund utilisation. At SASTIK/SWESTIC, I combined my accountant "
    "responsibilities with coordination of approximately seven community and public-health programmes. I worked with "
    "programme leadership, field teams, government offices, hospitals and funding stakeholders to follow projects from "
    "planning to implementation. I monitored budgets, tracked funds and payroll, collected quotations, followed up on "
    "purchasing and payments, maintained audit evidence and supported staff training and field reporting. At Isha "
    "Outreach, I continued to support funded programmes through accounting, expenditure monitoring, financial reports "
    "and audit documentation. These experiences closely connect with your need for visibility into project progress, "
    "fund utilisation, risks and follow-up actions.",

    "People, systems and change. Since 2012, my work at Atlas Development Corporation and its successor, CliniSys "
    "India Private Limited, has expanded into HR administration, employee lifecycle management, benefits, procurement, "
    "facilities, government compliance and global HRIS and compensation analytics. I supported documentation and "
    "regulatory follow-through during acquisition and company-name changes. More recently, I have worked with US and "
    "global colleagues, maintaining data in systems including UKG and HiBob, supporting compensation reporting and "
    "audits, improving processes and helping teams complete work across organisational boundaries.",

    "Procurement with purpose. Across these roles, I have worked with operational requirements, supplier "
    "quotations, purchasing documentation, approvals, payment follow-up and record maintenance. My focus has been on "
    "matching what is purchased to the actual business or programme requirement, ensuring that the relevant evidence is "
    "available and that stakeholders know what action is needed next.",

    "## Why this role, and why now",

    "I understand that the Sustainability Finance PMO role requires structured project plans, KPI and risk tracking, "
    "management reporting, budgeting and close collaboration with finance and programme managers. My direct experience "
    "in accounting, budget monitoring, audits, programme coordination and reporting gives me a practical foundation. I "
    "would bring an organised approach to documentation, early escalation, clear communication and consistent "
    "follow-through. I also recognise that formal PMO practices and certain finance activities, such as accruals and "
    "month-end close, may require further role-specific learning; I would approach those responsibilities with honesty "
    "and commitment.",

    "What motivates me is the opportunity to make complex work easier for others to manage: turning scattered inputs "
    "into reliable information, ensuring funds and actions are traceable, and helping programme leaders focus on "
    "outcomes. I would welcome the opportunity to bring that mindset to Novo Nordisk's Sustainability organisation and "
    "to grow with the team.",

    "Thank you for considering my application. I would value a conversation about how my experience across finance, "
    "programme delivery, people operations and systems could contribute to your team.",
]


PHONE = "+91 78069 98019"


def cover_letter():
    """Same format as the Word letter (name, contact line, date, recipient, subject, two sub-headings),
    in the portfolio's fonts and colours."""
    doc = SimpleDocTemplate(str(OUT / "Rajeswari_Govindhan_Cover_Letter.pdf"), pagesize=A4,
                            leftMargin=20 * mm, rightMargin=20 * mm, topMargin=18 * mm, bottomMargin=18 * mm,
                            title=f"{NAME} - Cover letter", author=NAME,
                            subject="Associate Lead - Finance PMO (Level 7), Requisition 349764")
    sub = ParagraphStyle("sub", fontName="Helvetica-Bold", fontSize=12.5, leading=16, textColor=NAVY,
                         spaceBefore=6, spaceAfter=5)
    st = [Paragraph(NAME.upper(), S["name"]),
          HRFlowable(width="100%", thickness=2, color=TEAL, spaceBefore=2, spaceAfter=8),
          Paragraph(f'Chennai, India &nbsp;|&nbsp; {PHONE} &nbsp;|&nbsp; '
                    f'<a href="mailto:{EMAIL}" color="#0f8f80">{EMAIL}</a>', S["letter"]),
          Paragraph(LETTER_DATE, S["letter"]),
          Paragraph("Hiring Manager<br/>GBS Sustainability<br/>Novo Nordisk, Bengaluru", S["letter"]),
          Paragraph("Subject: Associate Lead - Finance PMO (Level 7) | Requisition 349764", S["letter"]),
          Paragraph("Dear Hiring Manager,", S["letter"])]
    for p in LETTER:
        st.append(Paragraph(p[3:], sub) if p.startswith("## ") else Paragraph(p, S["letter"]))
    st.append(Paragraph(f"Sincerely,<br/>{NAME}", S["letter"]))
    doc.build(st)


if __name__ == "__main__":
    OUT.mkdir(exist_ok=True)
    resume()
    cover_letter()
    print("Wrote", *(p.name for p in OUT.glob("*.pdf")))

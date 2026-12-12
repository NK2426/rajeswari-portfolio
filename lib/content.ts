export const NAV = [
  { id: "bring", label: "What I bring" },
  { id: "experience", label: "Experience" },
  { id: "cases", label: "Case studies" },
  { id: "governance", label: "How I work" },
  { id: "ask", label: "Ask Raji" },
];

export const TYPED = [
  "> analysing 20 years of finance, programme, people and HRIS experience…",
  "> where funds are going, what's outstanding, what leaders can trust.",
  "> output: traceable funds, clear actions, steady follow-through.",
];

// Skills network in the hero: three clusters joined to a central hub.
export const SKILL_GRAPH = [
  { name: "Finance", color: "#2dd4bf", skills: ["Cash and fund flow", "Budgets", "Audit support", "Spend monitoring"] },
  { name: "Coordination", color: "#60a5fa", skills: ["Programme follow-up", "Procurement", "Compliance", "Stakeholders"] },
  { name: "Analytics", color: "#a78bfa", skills: ["HRIS data", "IBM Cognos", "UKG · HiBob", "Compensation"] },
];

// Rotating achievements, all taken from the resume and cover letter.
export const ACHIEVEMENTS = [
  "Coordinated ~7 funded community projects",
  "Managed 200+ customer accounts in steel trading",
  "Introduced Tally-based accounting and stock records",
  "Supported an acquisition and company-name change",
  "Supported regional compensation audits",
  "Works with India, US and global teams",
];

export const SECTIONS = [
  { id: "top", label: "Intro" },
  { id: "path", label: "My path" },
  { id: "bring", label: "What I bring" },
  { id: "experience", label: "Experience" },
  { id: "cases", label: "Case studies" },
  { id: "governance", label: "How I work" },
  { id: "ask", label: "Ask Raji" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export const CHAPTERS = [
  {
    n: "01", years: "2005 – 2012", title: "The ledger",
    body: "Seven years as an accountant in a steel-trading business and two community-development NGOs. Daily accounts, fund flow, budgets and audit records taught me to see both the numbers and the operations behind them.",
    points: ["200+ customer accounts, ledgers and collections", "~7 funded projects coordinated alongside accounting", "Budgets, fund utilisation and audit evidence"],
  },
  {
    n: "02", years: "2012 – today", title: "People and data",
    body: "At Atlas Development Corporation, now CliniSys India, I moved from HR, administration and facilities into people operations, HRIS and compensation analytics, working with US and global teams through an acquisition and company-name change.",
    points: ["Employee lifecycle, benefits and compliance", "HRIS data in UKG and HiBob", "Compensation analysis, audits and benchmarking"],
  },
  {
    n: "03", years: "Next", title: "Sustainability",
    body: "Sustainability programmes need what I've practised for 20 years: knowing where funds are going, which commitments are outstanding, and information leaders can trust. I want to make that work easier to manage.",
    points: ["Visibility of project progress and risks", "Traceable fund utilisation", "Clear follow-up actions"],
  },
];

export const CONTACT = {
  email: "g.rajiindhu@gmail.com",
  linkedin: "https://www.linkedin.com/in/rajeswari-govindhan-0370a937/",
};

// Key numbers under the hero. viz picks the mini graphic (components/KpiViz.tsx);
// proof says where the number comes from and shows on hover.
export const KPIS = [
  { label: "Years of experience", count: 20, suffix: "+", tag: "From ledgers to global HRIS", viz: "timeline", proof: "Sivanandha · SWESTIC · Isha · CliniSys" },
  { label: "Projects handled", count: 15, suffix: "+", tag: "Budgets tracked from plan to delivery", viz: "bars", proof: "Funded NGO and business projects" },
  { label: "Customer accounts", count: 200, suffix: "+", tag: "Ledgers, credit and collections managed", viz: "ledger", proof: "Sivanandha Corporation · steel trading" },
  { label: "Years at CliniSys", count: 14, suffix: "+", tag: "Through an acquisition, now with US and global teams", viz: "globe", proof: "Atlas Development → CliniSys India · since 2012" },
] as const;

export const FUND = [
  { label: "Budget", w: "100%", value: "100%", cls: "muted" },
  { label: "Committed", w: "78%", value: "78%", cls: "" },
  { label: "Actuals", w: "64%", value: "64%", cls: "ok" },
  { label: "Variance", w: "14%", value: "-3%", cls: "warn" },
];

export const BRING = [
  { ic: "₹", title: "Financial ownership", body: "Daily accounts, cash and fund flow, customer and supplier ledgers, payments, payroll and audit records. At Sivanandha Corporation I introduced Tally-based accounting and stock records alongside manual controls." },
  { ic: "◷", title: "Programme coordination", body: "At SWESTIC I coordinated about seven funded projects alongside accounting, following them from planning to implementation with the director, field teams, funders and government offices." },
  { ic: "◈", title: "Fund utilisation", body: "Budgets, funding receipts, fund utilisation and expenditure evidence tracked so programme leaders can see where funds stand and what needs action next." },
  { ic: "▤", title: "Compliance and records", body: "Government departments, licences, renewals, statutory portals and SEZ records, plus documentation and follow-through during an acquisition and company-name change." },
  { ic: "↗", title: "People, systems and data", body: "Employee data in UKG, HiBob and related platforms; reporting, compensation analysis, regional compensation audits, salary benchmarking and annual reward cycles with US and global teams." },
  { ic: "⚙", title: "Procurement with purpose", body: "Quotations, purchasing documents, approvals and payment follow-up, matching what is bought to the real business or programme need and keeping the evidence available." },
];

// Text between ** ** is shown in bold.
export const JOBS = [
  {
    when: "May 2012 – Present", title: "HR, Administration, HRIS and Compensation", org: "CliniSys India Private Limited (formerly Atlas Development Corporation)",
    points: [
      "**People operations:** recruitment coordination, onboarding, employee records, leave, benefits, insurance, employee queries, performance reviews and separations.",
      "**HRIS and analytics:** maintained and reviewed employee data in UKG, HiBob and related platforms; supported reporting, compensation analysis, **regional compensation audits**, salary benchmarking and annual reward and benefit cycles.",
      "**Administration and facilities:** office operations, procurement, suppliers, housekeeping, workplace services and administrative budgets.",
      "**Compliance and corporate change:** government departments, licences, renewals, statutory portals and SEZ records; supported the **acquisition and company-name transition**.",
      "**Process and stakeholders:** documented procedures, trained users and implemented system and process improvements with US and global colleagues.",
    ],
  },
  {
    when: "Sep 2010 – May 2012", title: "Accountant", org: "Isha Outreach / Isha Foundation",
    points: [
      "Handled daily accounting entries, **cash and fund-flow records**, supporting vouchers and financial documentation for funded and government-linked programmes.",
      "Worked with programme managers on **budget proposals, expenditure monitoring**, financial reporting and audit preparation; supported project staff administration and compliance.",
    ],
  },
  {
    when: "Oct 2007 – Sep 2010", title: "Accountant and Project Coordination", org: "SWESTIC (community-development NGO)",
    points: [
      "Combined accounting with coordination of **approximately seven projects** covering tuberculosis, HIV/AIDS-related community services, women's self-help groups and community development.",
      "Tracked project budgets, funding receipts, **fund utilisation**, payroll, quotations, expenditure evidence and audit records with the director and field teams.",
      "Visited project locations and liaised with funders, government departments, hospitals and beneficiaries; supported staff training and stakeholder reporting.",
    ],
  },
  {
    when: "Jun 2005 – Sep 2007", title: "Accountant", org: "Sivanandha Corporation (steel trading)",
    points: [
      "Managed daybooks, cash flow, customer and supplier ledgers, collections, credit follow-up, payments, profit-and-loss records and banking for **200+ customers**.",
      "Administered salary and weekly wage records; maintained inventory, vouchers, bills, audit documentation and sales/service tax records.",
      "Introduced **Tally-based accounting and stock records** alongside manual controls; coordinated custom steel-cutting orders through production and dispatch verification.",
    ],
  },
];

export const CASES = [
  {
    tag: "Fund utilisation", title: "Coordinating funds with community delivery", chart: true,
    problem: "About seven funded projects (TB, HIV/AIDS-related services, women's self-help groups and community development) needed field delivery and accountability to funders and government.",
    approach: "I combined accounting with programme coordination: tracking budgets, funding receipts, fund utilisation, payroll, quotations and audit evidence, and liaising with the director, field teams, hospitals, funders and government departments.",
    result: "Financial documentation and project follow-up stayed connected to what was happening on the ground, from planning to implementation.", todo: "",
  },
  {
    tag: "Financial controls", title: "Bringing control to a steel-trading business",
    problem: "Customer orders, inventory, cash, credit, supplier activity and wages all had to line up for a business serving 200+ customers.",
    approach: "I managed daybooks, ledgers, collections, payments, banking and wage records, introduced Tally-based accounting and stock records alongside manual controls, and followed custom steel-cutting orders through production and dispatch.",
    result: "A more structured way to track accounts and inventory that supported day-to-day commercial decisions.", todo: "",
  },
  {
    tag: "People, systems and change", title: "Keeping people data reliable through change",
    problem: "Through an acquisition and company-name change, employee records, benefits, compliance and compensation data had to stay accurate for local and global teams.",
    approach: "I maintained employee data in UKG and HiBob, supported compensation analysis, regional compensation audits and salary benchmarking, handled statutory and SEZ documentation, and trained users on improved processes.",
    result: "A consistent coordination point through organisational change, and data that US and global colleagues could rely on.", todo: "",
  },
];

export const BVSA: [string, string][] = [["70%", "66%"], ["82%", "79%"], ["60%", "63%"], ["90%", "85%"], ["76%", "74%"], ["95%", "92%"]];

export const CADENCE = [
  { item: "Status, KPIs and dependencies", when: "weekly", kind: "ok" },
  { item: "Risk register and decision log", when: "live", kind: "ok" },
  { item: "Cost tracking and accruals", when: "month-end", kind: "info" },
  { item: "Variance analysis and fund utilisation", when: "monthly", kind: "info" },
  { item: "Leadership report and decision paper", when: "monthly", kind: "info" },
  { item: "Contract, project and financial records", when: "audit-ready", kind: "ok" },
];

export const PLAN = [
  { when: "30 days", body: "Map the portfolio: every project, budget owner, reporting line and KPI. Review the current trackers, close calendar and accrual process, and agree the reporting rhythm with leadership." },
  { when: "60 days", body: "Run one tracker for status, risk, decisions and fund utilisation, and lead the monthly variance review with Programme Managers." },
  { when: "90 days", body: "Simplify the process: reusable templates, a data-quality check Programme Managers can run themselves, and a concise monthly leadership report." },
];

// Preset interview answers, drawn from the resume and cover letter. Review with Raji so they're in her own voice.
export const QA: [string, string][] = [
  ["How do you keep a programme on budget?",
   "I treat a budget as a working control, not a one-off number. At SWESTIC I ran the finance side of about seven funded projects: **budgets, funding receipts, fund utilisation**, payroll, quotations and audit evidence, while coordinating delivery with the director and field teams. At Isha Outreach I worked with programme managers on budget proposals and expenditure monitoring. The result each time: spending traceable to the plan, variances followed up early, and leaders knowing exactly where funds stand."],
  ["Why a Sustainability Finance PMO role?",
   "Because it brings together the three things I have done for 20 years: **control the money, track the work and keep people aligned**. I have managed accounts and audits, coordinated funded projects from planning to implementation, and worked with US and global teams on data and reporting. A Finance PMO in Sustainability needs exactly that discipline, and it is work where getting the numbers right also supports environmental and social outcomes."],
  ["What makes you ready for a Finance PMO role?",
   "Two decades of doing its core work. **The money:** daily accounts, ledgers, profit-and-loss records, banking, payroll and audit files for a business with 200+ customers. **The projects:** about seven funded projects tracked against budgets from planning to implementation. **The people:** funders, government departments, hospitals, and US and global colleagues at CliniSys. Systems and templates differ between organisations; the discipline of accurate records, early escalation and follow-through is what I bring to all of them."],
  ["How do you coordinate across many stakeholders?",
   "I have done it in very different settings: directors, field teams, hospitals, government departments, funders and beneficiaries at SWESTIC, and **US and global colleagues** at CliniSys. The method stays the same. I agree what is needed, write it down, give every action an owner and a date, and escalate early when something slips, so nobody is surprised at review time."],
  ["What tools do you use?",
   "**Tally ERP 9, UKG, HiBob, IBM Cognos and Salesforce**, plus applicant tracking systems and HR, payroll and government compliance portals. Over my career I have moved from accounting software to statutory portals to global HR platforms, and trained users each time we introduced a new process. Any ERP or procurement platform, SAP and Coupa included, runs on the same principles: clean data, clear approvals and an audit trail."],
  ["How have you handled organisational change?",
   "I joined Atlas Development Corporation in 2012 and was a steady point of coordination through its **acquisition and company-name change** to CliniSys India. I managed the documentation and regulatory follow-through, kept licences and statutory records current, and kept employee records and benefits consistent while the organisation changed around us."],
];

export const SKILLS = [
  { title: "Finance and controls", tags: ["Accounting and financial controls", "Cash and fund flow", "Budgets and expenditure", "Payroll, wages and benefits", "Audits and records"] },
  { title: "Coordination and compliance", tags: ["NGO project coordination", "Procurement, vendors and facilities", "Government portals and licences", "SEZ records", "Process improvement and training"] },
  { title: "People, analytics and systems", tags: ["Employee lifecycle", "HRIS data", "Compensation analytics", "Salary benchmarking", "Tally ERP 9", "UKG", "HiBob", "IBM Cognos", "Salesforce", "ATS platforms"] },
];
// How she works, shown beside the skills.
export const WAYS = ["Every action has an owner", "Early escalation", "Audit-ready records", "Clear leadership updates", "Process improvement"];

export const EDUCATION = [
  ["MBA, Human Resource Management", "Annamalai University"],
  ["B.Sc. Mathematics", "Madurai Kamaraj University"],
  ["Know Your Numbers: accounting, finance and taxation", "Professional learning"],
  ["Business English Certificate (Vantage)", "Cambridge BEC"],
  ["Diploma in Cooperative Management", "DCM"],
  ["Diploma in Office Automation", "DOA"],
];

// Downloadable documents in /public (generated by scripts/generate_docs.py).
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const DOCS = {
  resume: { href: `${BASE}/Rajeswari_Govindhan_Resume.pdf`, label: "Download resume", meta: "PDF · 2 pages" },
  cover: { href: `${BASE}/Rajeswari_Govindhan_Cover_Letter.pdf`, label: "Cover letter", meta: "PDF · 2 pages · Associate Lead – Finance PMO" },
};

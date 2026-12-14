export const NAV = [
  { id: "bring", label: "What I bring" },
  { id: "experience", label: "Experience" },
  { id: "cases", label: "Case studies" },
  { id: "governance", label: "How I work" },
  { id: "ask", label: "Ask Raji" },
];

export const TYPED = [
  "> analysing 20 years of finance, accounts and project coordination…",
  "> budgets, accruals, reconciliations: one clear view for leaders.",
  "> output: traceable funds, on-time reporting, steady follow-through.",
];

// Skills network in the hero: three clusters joined to a central hub.
export const SKILL_GRAPH = [
  { name: "Finance", color: "#2dd4bf", skills: ["Ledgers and cash book", "Month-end close", "Accruals", "Reconciliations"] },
  { name: "Projects", color: "#60a5fa", skills: ["Budget vs actual", "Fund utilisation", "Procurement and POs", "Stakeholders"] },
  { name: "Compliance", color: "#a78bfa", skills: ["SEZ reporting", "Tax reports", "Licences", "Audit records"] },
];

// Rotating achievements, all taken from the resume.
export const ACHIEVEMENTS = [
  "Coordinated about seven funded community programmes",
  "Managed 200+ customer accounts in steel trading",
  "Introduced Tally-based accounting and stock records",
  "Monthly, quarterly and annual tax reporting",
  "SEZ invoice reporting and licence renewals",
  "CSR budgets tracked against approved purpose",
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
    body: "Seven years as an accountant in a steel-trading business and two community-development NGOs. Daily accounts, month-end closing, reconciliations, budgets and audit records taught me to see both the numbers and the operations behind them.",
    points: ["200+ customer accounts, ledgers and collections", "About seven funded programmes coordinated alongside accounting", "Month-end reviews, accruals and budget vs actual"],
  },
  {
    n: "02", years: "2012 – today", title: "Operations and compliance",
    body: "At Atlas Development Corporation, now CliniSys India, my work spans finance and accounts administration, procurement, SEZ and statutory reporting, facilities, CSR and people operations, with US and global teams, through an acquisition and company-name change.",
    points: ["Cash book, ledgers, payments and receipts", "SEZ invoice reporting and tax submissions", "Procurement, purchase orders and budgets"],
  },
  {
    n: "03", years: "Next", title: "Sustainability",
    body: "Sustainability programmes need what I've practised for 20 years: knowing where funds are going, which commitments are outstanding, and information leaders can trust. I want that discipline to support programmes that improve people's lives.",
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
  { label: "Years of Experience", count: 20, suffix: "+", tag: "From Ledgers to Financial Reporting", viz: "timeline", proof: "Sivanandha · SWESTIC · Isha · CliniSys" },
  { label: "Projects Handled", count: 15, suffix: "+", tag: "Budgets Tracked from Plan to Delivery", viz: "bars", proof: "Career total: NGO programmes, CSR and business projects" },
  { label: "Customer Accounts", count: 200, suffix: "+", tag: "Ledgers, Credit and Collections Managed", viz: "ledger", proof: "Sivanandha Corporation · steel trading" },
  { label: "Core Functions", count: 5, suffix: "", tag: "Finance, Project Management, Compliance, Procurement and People Ops", viz: "ring", proof: "Steel trading · NGOs · healthcare software" },
] as const;

export const FUND = [
  { label: "Budget", w: "100%", value: "100%", cls: "muted" },
  { label: "Committed", w: "78%", value: "78%", cls: "" },
  { label: "Actuals", w: "64%", value: "64%", cls: "ok" },
  { label: "Variance", w: "14%", value: "-3%", cls: "warn" },
];

export const BRING = [
  { ic: "₹", title: "Accounts and month-end", body: "Cash book, ledgers, payments and receipts, with month-end closing support, accruals and account reconciliations. At Sivanandha Corporation I introduced Tally-based accounting and stock records alongside manual controls." },
  { ic: "◷", title: "Programme coordination", body: "At SWESTIC I combined accounting with coordinating about seven funded programmes, following them from planning to implementation with the director, field teams, funders and government offices." },
  { ic: "◈", title: "Budget vs actual", body: "Programme-wise expenditure monitoring, budget-versus-actual reviews and fund-utilisation tracking, so programme leaders see where funds stand and what needs action next." },
  { ic: "▤", title: "Statutory and SEZ reporting", body: "Purchase and sales invoice reporting to the SEZ office, monthly, quarterly and annual tax-report submissions, licence applications and renewals, and government follow-up." },
  { ic: "⚙", title: "Procurement with purpose", body: "Quotation sourcing, comparison and verification, purchase requisitions and purchase orders, vendor documentation and payment follow-up, matched to the real business need." },
  { ic: "❋", title: "CSR and global teams", body: "CSR initiatives with fund allocation tracked against the approved purpose and budget, plus training programmes and cross-cultural coordination with visiting global teams." },
];

// Text between ** ** is shown in bold.
export const JOBS = [
  {
    when: "May 2012 – Present", title: "People Operations Specialist", org: "CliniSys India Private Limited (formerly Atlas Development Corporation)",
    points: [
      "**Finance and accounts:** maintained cash book and ledger records; coordinated payment and receipt processes, supporting documents and follow-up.",
      "**Procurement and budgets:** quotation collection, comparison and verification, purchase requisitions and **purchase orders**; monitored administrative budgets, vendor documentation and payments.",
      "**SEZ and statutory reporting:** purchase and sales invoice reporting to the **SEZ office**; monthly, quarterly and annual **tax-report submissions** with supporting records.",
      "**Government compliance:** licence applications and renewals, statutory portal updates and follow-up; supported the **acquisition and company-name transition**.",
      "**Training, global teams and CSR:** coordinated training programmes and visiting global teams; supported CSR initiatives, tracking spending against the approved purpose and budget.",
      "**Facilities and people operations:** office administration, housekeeping, suppliers, insurance and benefits, employee lifecycle and HRIS records.",
    ],
  },
  {
    when: "Sep 2010 – May 2012", title: "Accountant", org: "Isha Outreach",
    points: [
      "Maintained day-to-day accounting entries, **cash and fund-flow records** and vouchers for funded and government-linked programmes; supported **month-end closing, reconciliations and accrual documentation**.",
      "Worked with programme managers on budget proposals, programme-wise expenditure monitoring and **budget-versus-actual reviews**; tracked fund utilisation and prepared financial reporting inputs and audit records.",
    ],
  },
  {
    when: "Oct 2007 – Sep 2010", title: "Accountant and Project Coordination", org: "SWESTIC (community-development NGO)",
    points: [
      "Combined accounting with coordination of **about seven funded programmes** covering tuberculosis, HIV/AIDS-related community services, women's self-help groups and community development.",
      "Monitored programme budgets, funding receipts, **fund utilisation**, payroll, quotations and expenditure evidence; supported month-end reviews, reconciliations, accrual records and budget-versus-actual tracking.",
      "Visited project locations and liaised with funders, government departments, hospitals and beneficiaries; followed up implementation progress and stakeholder updates.",
    ],
  },
  {
    when: "Jun 2005 – Sep 2007", title: "Accountant", org: "Sivanandha Corporation (steel trading)",
    points: [
      "Maintained daybooks, cash and bank records, customer and supplier ledgers, collections and profit-and-loss information for **200+ customers**; supported reconciliations and **month-end financial closing**.",
      "Handled salary and weekly wage records, inventory, vouchers and bills; tracked expenses and assisted with audit and sales/service tax records.",
      "Introduced **Tally-based accounting and stock records** alongside manual controls; coordinated custom steel-cutting orders through production and dispatch verification.",
    ],
  },
];

export const CASES = [
  {
    tag: "Fund utilisation", title: "Coordinating funds with community delivery", chart: true,
    problem: "About seven funded programmes (TB, HIV/AIDS-related services, women's self-help groups and community development) needed field delivery and accountability to funders and government.",
    approach: "I combined accounting with programme coordination: monitoring budgets, funding receipts and fund utilisation, running month-end reviews and budget-versus-actual tracking, and liaising with the director, field teams, hospitals, funders and government departments.",
    result: "Financial records and project follow-up stayed connected to what was happening on the ground, from planning to implementation.", todo: "",
  },
  {
    tag: "Financial controls", title: "Bringing control to a steel-trading business",
    problem: "Customer orders, inventory, cash, credit, supplier activity and wages all had to line up for a business serving 200+ customers.",
    approach: "I maintained daybooks, cash and bank records and ledgers, supported reconciliations and month-end closing, introduced Tally-based accounting and stock records alongside manual controls, and followed custom orders through production and dispatch.",
    result: "A more structured way to track accounts and inventory that supported day-to-day commercial decisions.", todo: "",
  },
  {
    tag: "Statutory reporting", title: "Keeping SEZ and tax reporting on time",
    problem: "As a Special Economic Zone unit going through an acquisition and company-name change, the business had to keep invoice reporting, tax submissions and licences current with several government offices.",
    approach: "I coordinated purchase and sales invoice reporting to the SEZ office, monthly, quarterly and annual tax-report submissions with the relevant teams, and licence applications and renewals, keeping supporting records for each.",
    result: "Submissions and renewals tracked to their deadlines, with records ready for review throughout the company transition.", todo: "",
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

// Preset interview answers, drawn from the resume. Review with Raji so they're in her own voice.
export const QA: [string, string][] = [
  ["How do you keep a programme on budget?",
   "I treat a budget as a working control, not a one-off number. At SWESTIC I ran the finance side of about seven funded programmes: **budgets, funding receipts, fund utilisation** and expenditure evidence, with month-end reviews and budget-versus-actual tracking. At Isha Outreach I did programme-wise expenditure monitoring and budget-versus-actual reviews with programme managers. The result each time: spending traceable to the plan, variances followed up early, and leaders knowing exactly where funds stand."],
  ["Have you handled month-end close and accruals?",
   "Yes, across my accounting roles. At Sivanandha Corporation I supported **month-end financial closing** and periodic reconciliations for a business with 200+ customers. At SWESTIC and Isha Outreach I supported month-end reviews, **account reconciliations and accrual documentation**, and organised records for audit. Today at CliniSys I keep the cash book and ledgers and coordinate payments, receipts and periodic tax reports."],
  ["Why a Sustainability Finance PMO role?",
   "Because it brings together what I have done for 20 years: **control the money, track the work and keep people aligned**, for organisations that make a difference to people's lives. I have worked in community health programmes, CSR initiatives and healthcare technology. A Finance PMO in Sustainability lets me apply that financial discipline to programmes with a lasting social and environmental impact."],
  ["What makes you ready for a Finance PMO role?",
   "Two decades of doing its core work. **The money:** cash book, ledgers, month-end closing, accruals and reconciliations. **The projects:** funded programmes tracked against budgets from planning to implementation, with budget-versus-actual reviews. **The compliance:** SEZ invoice reporting, periodic tax submissions and licences. **The people:** funders, government departments and US and global colleagues. The discipline of accurate records, early escalation and follow-through is what I bring to all of them."],
  ["How do you coordinate across many stakeholders?",
   "I have done it in very different settings: directors, field teams, hospitals, government departments, funders and beneficiaries at SWESTIC, and SEZ and government offices, vendors and **US and global colleagues** at CliniSys. The method stays the same. I agree what is needed, write it down, give every action an owner and a date, and escalate early when something slips, so nobody is surprised at review time."],
  ["What tools do you use?",
   "**Tally ERP 9, Microsoft Excel and PowerPoint** for accounts and reporting, plus UKG, HiBob, IBM Cognos, Salesforce, Team Tailor and government compliance portals. I am also pursuing an MBA in Business Analytics. Any ERP or procurement platform, SAP and Coupa included, runs on the same principles: clean data, clear approvals and an audit trail."],
];

export const SKILLS = [
  { title: "Finance and accounts", tags: ["Cash book and ledgers", "Payments and receipts", "Month-end closing support", "Accruals and reconciliations", "Budget vs actual", "Fund utilisation and reporting", "Audit documentation"] },
  { title: "Compliance and procurement", tags: ["SEZ invoice reporting", "Monthly, quarterly and annual tax reports", "Licence applications and renewals", "Quotations and purchase orders", "Vendor management"] },
  { title: "Coordination and systems", tags: ["Project coordination", "CSR budget coordination", "Training and global teams", "Tally ERP 9", "Excel", "PowerPoint", "UKG", "HiBob", "IBM Cognos", "Salesforce", "Team Tailor"] },
];
// How she works, shown beside the skills.
export const WAYS = ["Every action has an owner", "Early escalation", "Audit-ready records", "Clear leadership updates", "Process improvement"];

export const EDUCATION = [
  ["MBA, Business Analytics (pursuing)", "Manipal University Jaipur"],
  ["MBA, Human Resource Management", "Annamalai University"],
  ["B.Sc. Mathematics", "Madurai Kamaraj University"],
  ["Know Your Numbers: accounting, finance and taxation", "Professional learning"],
  ["Business English Certificate (Vantage)", "Cambridge BEC"],
  ["Diplomas: Cooperative Management · Office Automation", "DCM · DOA"],
];

// Downloadable documents in /public (generated by scripts/generate_docs.py).
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const DOCS = {
  resume: { href: `${BASE}/Rajeswari_Govindhan_Resume.pdf`, label: "Download resume", meta: "PDF · 3 pages" },
  cover: { href: `${BASE}/Rajeswari_Govindhan_Cover_Letter.pdf`, label: "Cover letter", meta: "PDF · 1 page · Associate Lead – Finance PMO" },
};

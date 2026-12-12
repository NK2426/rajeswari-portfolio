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
  "Coordinated ~7 funded community programmes",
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
    points: ["200+ customer accounts, ledgers and collections", "~7 funded programmes coordinated alongside accounting", "Budgets, fund utilisation and audit evidence"],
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

export const KPIS = [
  { label: "Years of experience", count: 20, suffix: "+", tag: "since 2005", w: "100%" },
  { label: "Funded programmes", count: 7, suffix: "", tag: "approx. · TB · HIV/AIDS · self-help groups", w: "60%" },
  { label: "Customer accounts", count: 200, suffix: "+", tag: "ledgers · credit · collections", w: "85%" },
  { label: "Teams worked with", text: "Global", tag: "India · US · global HRIS and audits", w: "90%" },
];

export const FUND = [
  { label: "Budget", w: "100%", value: "100%", cls: "muted" },
  { label: "Committed", w: "78%", value: "78%", cls: "" },
  { label: "Actuals", w: "64%", value: "64%", cls: "ok" },
  { label: "Variance", w: "14%", value: "-3%", cls: "warn" },
];

export const BRING = [
  { ic: "₹", title: "Financial ownership", body: "Daily accounts, cash and fund flow, customer and supplier ledgers, payments, payroll and audit records. At Sivanandha Corporation I introduced Tally-based accounting and stock records alongside manual controls." },
  { ic: "◷", title: "Programme coordination", body: "At SASTIK/SWESTIC I coordinated about seven funded programmes alongside accounting, following them from planning to implementation with the director, field teams, funders and government offices." },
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
    when: "Oct 2007 – Sep 2010", title: "Accountant and Project Coordination", org: "SASTIK / SWESTIC (community-development NGO)",
    points: [
      "Combined accounting with coordination of **approximately seven programmes** covering tuberculosis, HIV/AIDS-related community services, women's self-help groups and community development.",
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
    problem: "About seven funded programmes (TB, HIV/AIDS-related services, women's self-help groups and community development) needed field delivery and accountability to funders and government.",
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
  { when: "30 days", body: "Learn the portfolio. Map every project, budget owner and reporting line, agree on KPIs, and learn the team's month-end and accrual routines." },
  { when: "60 days", body: "Set up one tracker for status, risk, decisions and fund utilisation, and take part in the first month-end close and variance review." },
  { when: "90 days", body: "Simplify the process. Create reusable templates and a data-quality check that Programme Managers can run themselves." },
];

// Preset interview answers, drawn from the resume and cover letter. Review with Raji so they're in her own voice.
export const QA: [string, string][] = [
  ["How do you keep a programme on budget?",
   "I started as an accountant, so I treat a budget as a working plan. At SASTIK/SWESTIC I tracked budgets, funding receipts, **fund utilisation**, quotations and expenditure evidence for about seven programmes, and at Isha Outreach I worked with programme managers on budget proposals and expenditure monitoring. The aim is always the same: everyone knows where funds stand and what action is needed next."],
  ["Why a Sustainability Finance PMO role?",
   "Good operations depend on knowing **where funds are going, what teams need and which commitments are outstanding**. That is what I have done across accounting, community programmes and business operations. A Finance PMO brings financial discipline, project coordination and follow-through together, and in Sustainability that work also supports environmental and social outcomes."],
  ["What would you still need to learn?",
   "I want to be honest: formal PMO practices and some finance activities, such as **accruals and month-end close**, would need role-specific learning. My foundation is accounting, budget monitoring, audits, programme coordination and reporting, and I have learned every system my roles have needed. I would approach the rest with the same commitment."],
  ["How do you coordinate across many stakeholders?",
   "At SASTIK/SWESTIC I worked with the director, field teams, hospitals, government departments, funders and beneficiaries. At CliniSys I work with **US and global colleagues** on HRIS data and compensation. In both, I write things down, escalate early and make sure every action has an owner."],
  ["What tools do you use?",
   "**Tally ERP 9, UKG, HiBob, IBM Cognos and Salesforce**, plus applicant tracking systems and HR, payroll and government compliance portals. I haven't used SAP or Coupa hands-on yet. I pick up new systems by learning the process and the controls behind them, and I have trained users when we introduced new processes."],
  ["How have you handled organisational change?",
   "I joined Atlas Development Corporation in 2012 and supported it through the **acquisition and company-name change** to CliniSys India. I managed the documentation and regulatory follow-through, licences and statutory records, and kept employee records and benefits consistent while the organisation changed around us."],
];

export const SKILLS = [
  { title: "Finance and controls", tags: ["Accounting and financial controls", "Cash and fund flow", "Budgets and expenditure", "Payroll, wages and benefits", "Audits and records"] },
  { title: "Coordination and compliance", tags: ["NGO project coordination", "Procurement, vendors and facilities", "Government portals and licences", "SEZ records", "Process improvement and training"] },
  { title: "People, analytics and systems", tags: ["Employee lifecycle", "HRIS data", "Compensation analytics", "Salary benchmarking", "Tally ERP 9", "UKG", "HiBob", "IBM Cognos", "Salesforce", "ATS platforms"] },
];
export const GROWING = ["Formal PMO practices", "Accruals and month-end close", "Sustainability reporting", "SAP", "Coupa"];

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

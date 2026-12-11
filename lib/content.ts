export const NAV = [
  { id: "bring", label: "What I bring" },
  { id: "experience", label: "Experience" },
  { id: "cases", label: "Case studies" },
  { id: "governance", label: "How I work" },
  { id: "ask", label: "Ask Raji" },
];

export const TYPED = [
  "> analysing 20 years of finance, HR and analytics experience…",
  "> fund utilisation, variance and risks: one clear view for leaders.",
  "> output: structure, clarity and on-budget delivery.",
];

// Skills network in the hero: three clusters joined to a central hub.
export const SKILL_GRAPH = [
  { name: "Finance", color: "#2dd4bf", skills: ["Budgeting", "Reconciliation", "Internal audit", "Spend monitoring"] },
  { name: "Governance", color: "#60a5fa", skills: ["KPI tracking", "Risk and compliance", "SOPs and records", "Stakeholders"] },
  { name: "Analytics", color: "#a78bfa", skills: ["Advanced Excel", "IBM Cognos", "UKG · HiBOB", "Leadership reports"] },
];

// Rotating achievements, all taken from the resume.
export const ACHIEVEMENTS = [
  "Leads the regional annual reward cycle",
  "Supervised ISO and SEZ audits",
  "Supported benefits and records through an acquisition",
  "7 years of budgets, reconciliations and internal audit",
  "Trained managers and HR teams on new HR systems",
  "Runs regional compensation audits",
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
    body: "Seven years as an accountant across a manufacturer, a non-profit and a cooperative. Budgets, reconciliations, internal audits and SOPs taught me that every number needs an owner and a trail.",
    points: ["Budget proposals with programme managers", "Spending tracked against funding guidelines", "Internal audits and financial reports"],
  },
  {
    n: "02", years: "2012 – today", title: "People and data",
    body: "At CliniSys I moved from HR and admin into HRIS and compensation. I've worked with procurement, vendors, ISO and SEZ audits, an acquisition and the regional reward cycle, all of it running on data.",
    points: ["HR and finance analytics in Cognos and UKG", "Regional reward cycle and compensation audits", "System improvements and team training"],
  },
  {
    n: "03", years: "Next", title: "Sustainability",
    body: "Sustainability programmes need what I've practised for 20 years: clear budgets, reliable data and steady governance. I want to make projects, funds and decisions visible for the team.",
    points: ["Project governance and decision logs", "Fund utilisation and variance reporting", "Insight leaders can act on"],
  },
];

export const CONTACT = {
  email: "g.rajiindhu@gmail.com",
  linkedin: "https://www.linkedin.com/in/rajeswari-govindhan-0370a937/",
};

export const KPIS = [
  { label: "Years of experience", count: 20, suffix: "", tag: "since 2005", w: "100%" },
  { label: "Finance and accounting", count: 7, suffix: " yrs", tag: "budgets · audits · reconciliations", w: "60%" },
  { label: "Analytics and ERP tools", count: 7, suffix: "+", tag: "Excel · Cognos · UKG · Tally", w: "85%" },
  { label: "Audits and compliance", text: "ISO · SEZ", tag: "audit-ready records", w: "90%" },
];

export const FUND = [
  { label: "Budget", w: "100%", value: "100%", cls: "muted" },
  { label: "Committed", w: "78%", value: "78%", cls: "" },
  { label: "Actuals", w: "64%", value: "64%", cls: "ok" },
  { label: "Variance", w: "14%", value: "-3%", cls: "warn" },
];

export const BRING = [
  { ic: "◷", title: "Project management", body: "I plan, coordinate and track work to fixed timelines with clear owners and follow-up actions. I lead the regional annual reward cycle, supervised ISO and SEZ audits, and coordinated across departments during an acquisition." },
  { ic: "₹", title: "Financial oversight", body: "Budgets, cost tracking, reconciliations and internal audit. I built budget proposals with programme managers and kept spending within funding guidelines." },
  { ic: "◈", title: "Data and insight", body: "I collect, validate and analyse data in IBM Cognos, UKG and Excel, then turn people and finance metrics into recommendations leaders can act on." },
  { ic: "▤", title: "Governance and records", body: "Documentation procedures, SOPs and compliance records that stand up to ISO and SEZ audits. Every decision has a trail." },
  { ic: "↗", title: "Leadership reporting", body: "Management reports and recommendations for HR Business Partners and regional leaders, at the level of detail each audience needs." },
  { ic: "⚙", title: "Simpler ways of working", body: "I analyse, recommend and roll out system improvements, then train teams on them so the tools keep working after I hand them over." },
];

export const GANTT = [
  { label: "Sivanandha Corp · Accountant", l: "0%", w: "11%", text: "05–07", cls: "c1" },
  { label: "SWESTIC · Accountant", l: "11%", w: "15%", text: "07–10", cls: "c1" },
  { label: "Isha Outreach · Accountant", l: "26%", w: "9%", text: "10–12", cls: "c1" },
  { label: "CliniSys · HR and Admin", l: "35%", w: "40%", text: "2012 – 2021", cls: "c2" },
  { label: "CliniSys · HRIS and Compensation", l: "75%", w: "25%", text: "2021 – now", cls: "c3" },
];

// Text between ** ** is shown in bold.
export const JOBS = [
  {
    when: "Jun 2021 – Present", title: "HRIS and Compensation Manager", org: "CliniSys India · Kolkata",
    points: [
      "Own HR analytics and reporting, with a focus on people metrics and **finance analytics**, so management can decide on reliable data.",
      "Lead the **regional annual reward cycle**: salary benchmarking, budget alignment and benefit renewals.",
      "Run regional compensation audits and advise HR Business Partners on policy and market trends.",
      "Analyse, recommend and implement system improvements, and train staff and managers on new processes.",
      "Write documentation procedures and guidelines that make HR operations more consistent.",
    ],
  },
  {
    when: "May 2019 – Jun 2021", title: "Senior HR and Admin Executive", org: "CliniSys India",
    points: [
      "Coordinated with several departments during the **company acquisition**, keeping benefits and records consistent.",
      "Supervised **ISO and SEZ audits** and kept the documentation compliant.",
      "Designed performance review processes that linked individual goals to business objectives.",
    ],
  },
  {
    when: "May 2012 – Apr 2019", title: "HR and Admin Executive", org: "CliniSys India",
    points: [
      "Managed **procurement, vendors and logistics** within budget limits.",
      "Maintained office documentation and records, and ran onboarding and engagement programmes.",
    ],
  },
  {
    when: "Sep 2010 – May 2012", title: "Accountant", org: "Isha Outreach · Coimbatore (non-profit)",
    points: [
      "Built **budget proposals** with programme managers and tracked spending against funding guidelines.",
      "Ran **internal audits** to keep finances compliant.",
      "Prepared stakeholder financial reports with key indicators to support strategic decisions.",
    ],
  },
  {
    when: "Jun 2005 – Sep 2010", title: "Accountant", org: "SWESTIC and Sivanandha Corporation · Dindigul",
    points: [
      "Managed financial records, budgets, reconciliations and analysis.",
      "Wrote standard operating procedures for accounting, which made reporting more accurate.",
      "Trained junior accounting staff, which reduced errors across the team.",
    ],
  },
];

export const CASES = [
  {
    tag: "Financial oversight", title: "Keeping a non-profit programme within its funding", chart: true,
    problem: "Programme spending had to stay within strict funding guidelines, and donors expected clear reporting.",
    approach: "I built budget proposals with programme managers, monitored expenditure against funding guidelines, and ran internal audits to keep a clean trail.",
    result: "Stakeholder reports that showed the key indicators at a glance.", todo: "[Add: % of budget used / audit outcome]",
  },
  {
    tag: "Project management", title: "Running the regional annual reward cycle",
    problem: "The reward cycle had to be delivered across the region on a fixed timeline, with salary decisions benchmarked against the market and kept within budget.",
    approach: "I planned the cycle end to end, covering salary benchmarking, budget alignment and benefit renewals, working with HR Business Partners to the regional timeline.",
    result: "Delivered on schedule, with documented decisions.", todo: "[Add: number of employees covered / cycles run]",
  },
  {
    tag: "Data and governance", title: "Turning HR data into finance-ready insight",
    problem: "Management needed reliable people and cost data from several HR systems to make reward and workforce decisions.",
    approach: "I own HR and finance analytics reporting in IBM Cognos and UKG, wrote documentation guidelines, and trained HR staff and managers on new systems and processes.",
    result: "Reporting that leaders use for reward and workforce decisions.", todo: "[Add: reports produced / audience / time saved]",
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
  { when: "30 days", body: "Learn the portfolio. Map every project, budget owner and reporting line, and agree on KPIs with the Associate Director." },
  { when: "60 days", body: "Set up one tracker for status, risk, decisions and fund utilisation, and run the first month-end close and variance review." },
  { when: "90 days", body: "Simplify the process. Create reusable templates and a data-quality check that Programme Managers can run themselves." },
];

// Preset interview answers. Review with Raji so they're in her own voice.
export const QA: [string, string][] = [
  ["How do you keep a programme on budget?",
   "I started my career as an accountant, so I treat a budget as a working plan rather than a one-off number. At Isha Outreach I built budget proposals with programme managers, **monitored expenditure against funding guidelines** and ran internal audits so every rupee had a clear trail. In Sustainability I'd build on that with the month-end routine the role needs: accruals, short variance notes and one view of fund utilisation."],
  ["Why move into Sustainability?",
   "My work has always sat where **money, data and people** meet: seven years in accounting, then HR operations, analytics and compensation. Sustainability programmes need exactly that mix: clear budgets, reliable data and people who keep cross-functional work moving. I want that structure to serve work that matters beyond one company."],
  ["How do you present complex data to leaders?",
   "I start from the decision the leader has to make, not from the data. At CliniSys I turn people and finance metrics from **IBM Cognos and UKG** into short recommendations for HR Business Partners and regional leaders. Usually that's one page covering what changed, why it matters and what we need from you, with the detail in an appendix."],
  ["How do you run project governance?",
   "On the regional reward cycle and the ISO and SEZ audits I worked to fixed timelines with clear owners, documented decisions and audit-ready records. For Sustainability I'd formalise that into a weekly status with KPIs, a live **risk register and decision log**, and month-end cost reviews, so risks come up early, not late."],
  ["What tools do you use?",
   "**Advanced Excel and PowerPoint** every day, plus IBM Cognos, UKG (UltiPro), HiBOB, Salesforce and Tally ERP 9. I haven't used SAP or Coupa hands-on yet. I pick up new systems quickly, and at CliniSys I train HR staff and managers whenever we introduce a new system."],
  ["How do you work across countries and time zones?",
   "CliniSys is a global organisation, so I apply **global policies while adapting them to local needs** every day. I communicate early, write things down and make sure every action has a clear owner, which matters most when half the team is asleep."],
];

export const SKILLS = [
  { title: "Finance and analysis", tags: ["Budgeting", "Cost tracking", "Reconciliation", "Internal audit", "Expenditure monitoring", "Salary benchmarking", "Financial reporting"] },
  { title: "Project and governance", tags: ["Planning and tracking", "KPIs", "Risk and compliance", "SOPs and documentation", "Stakeholder management", "Vendors and procurement"] },
  { title: "Tools", tags: ["Advanced Excel", "PowerPoint", "IBM Cognos", "UKG (UltiPro)", "HiBOB", "Salesforce", "Tally ERP 9"] },
];
export const GROWING = ["Sustainability reporting", "SAP", "Coupa"];

export const EDUCATION = [
  ["MBA, Human Resource Management", "Annamalai University"],
  ["B.Sc. Mathematics", "Madurai Kamaraj University"],
  ["Know Your Numbers: accounting, finance and taxation", "Accopedia, Coimbatore"],
  ["Business English Certificate (Vantage)", "Cambridge BEC"],
  ["Diplomas: cooperative management and office automation", "DCM · DOA"],
  ["Tally ERP 9", "Accounting software"],
];

// Downloadable documents in /public (generated by scripts/generate_docs.py).
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const DOCS = {
  resume: { href: `${BASE}/Rajeswari_Govindhan_Resume.pdf`, label: "Download resume", meta: "PDF · 2 pages" },
  cover: { href: `${BASE}/Rajeswari_Govindhan_Cover_Letter.pdf`, label: "Cover letter", meta: "PDF · 1 page · Associate Lead – Sustainability" },
};

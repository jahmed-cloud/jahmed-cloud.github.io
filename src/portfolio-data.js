import { FlaskConical, Activity, Fingerprint, Radar, ScrollText, Lock, KeyRound, Bot, LifeBuoy, Eraser, ShieldCheck, Printer, Bike, Server, Shield, Cloud, Workflow, Monitor } from 'lucide-react';

// ==========================================
// 1. YOUR PERSONAL DATA (GitHub Pages Fallback)
// ==========================================
export const DEFAULT_DATA = {
  name: "Junaid Ahmed",
  tagline: "Azure Cloud Security & Identity Architect",
  links: {
    linkedin: "https://linkedin.com/in/iamjahmed",
    github: "https://github.com/jahmed-cloud",
    email: "mailto:iam@jahmed.cloud",
    blog: "https://learncloud.guru",
    // Put a PDF at public/resume.pdf and set this to "/resume.pdf" to show the Resume button
    resume: ""
  }
};

// ==========================================
// 2. HYBRID LOGIC
// ==========================================
// window is undefined while the page is pre-rendered at build time
const env = (typeof window !== 'undefined' && window.ENV) || {};
export const PROFILE = {
  name: env.USER_NAME || DEFAULT_DATA.name,
  tagline: env.USER_TAGLINE || DEFAULT_DATA.tagline,
  links: {
    linkedin: env.LINKEDIN_URL !== undefined ? env.LINKEDIN_URL : DEFAULT_DATA.links.linkedin,
    github: env.GITHUB_URL !== undefined ? env.GITHUB_URL : DEFAULT_DATA.links.github,
    email: env.EMAIL_ADDRESS !== undefined ? env.EMAIL_ADDRESS : DEFAULT_DATA.links.email,
    blog: env.BLOG_URL !== undefined ? env.BLOG_URL : DEFAULT_DATA.links.blog,
    resume: DEFAULT_DATA.links.resume
  }
};

// ==========================================
// 3. CONTENT
// ==========================================
// What the site is called (instead of "portfolio"). Shown in the page title and footer.
export const SITE_NAME = "Trust Boundary";
export const AVAILABILITY = ""; // e.g. "Available for new opportunities"; "" hides it
export const HEADLINE = "I'm an Azure cloud security and identity architect. I help large organizations move to Azure securely, control who has access, and keep cloud costs in check.";
export const MY_PATH = "My path: support engineer, Azure engineer, team lead, architect, security manager. Each step taught me something I still use every day.";
export const CURRENT_ROLE = { title: "Security Architect", team: "Cloud Center of Excellence", company: "Bühler Group", location: "Bengaluru, India" };
export const FOCUS = "Cloud adoption · Security & identity · FinOps · AI governance";
export const TOP_CERTS = ["SC-100", "AZ-305", "CISM", "MCT"];

export const MY_STATS = [
  { value: "10+", label: "Years in cloud & identity" },
  { value: "100K+", label: "Users under Zero Trust designs" },
  { value: "50+", label: "Enterprises across identity designs" },
  { value: "6", label: "Certifications, including SC-100, AZ-305 and CISM" }
];

export const ARCHITECTURE_APPROACH = [
  { title: "Understand the context", description: "Establish the business outcome, existing systems, dependencies and constraints before proposing a solution." },
  { title: "Make decisions explicit", description: "Compare options, document trade-offs and define the controls, ownership and exceptions the design requires." },
  { title: "Plan for delivery and operation", description: "Break the target design into achievable changes, with clear responsibilities, review points and evidence that the controls work." }
];

export const SKILL_GROUPS = [
  { title: "Identity & Access", icon: Shield, skills: ["Identity lifecycle & governance", "Least privilege, RBAC & access reviews", "Privileged access & just-in-time elevation", "Passwordless authentication", "Zero Trust architecture"] },
  { title: "Cloud Security & Governance", icon: Cloud, skills: ["Secure landing-zone architecture", "Network segmentation & firewall design", "Configuration baselines & policy enforcement", "Cloud posture & drift assessment", "FinOps & ownership"] },
  { title: "Automation & Delivery", icon: Workflow, skills: ["Terraform & policy as code", "PowerShell & Python", "CI/CD & change review", "Docker & self-hosted services", "Approval-driven remediation"] },
  { title: "Security Operations", icon: Monitor, skills: ["Security monitoring & observability", "KQL & log analytics", "Endpoint hardening & compliance", "Update & patch management", "Incident investigation support"] }
];

export const MY_CERTIFICATIONS = [
  { code: "SC-100", name: "Cybersecurity Architect Expert", issuer: "Microsoft" },
  { code: "AZ-305", name: "Azure Solutions Architect Expert", issuer: "Microsoft" },
  { code: "CISM", name: "Certified Information Security Manager", issuer: "ISACA" },
  { code: "SC-300", name: "Identity & Access Administrator", issuer: "Microsoft" },
  { code: "AZ-104", name: "Azure Administrator Associate", issuer: "Microsoft" },
  { code: "MCT", name: "Microsoft Certified Trainer", issuer: "Microsoft" }
];
export const MY_AWARD = "Instructor Recognition Award - 100+ students trained (Skillable)";

export const MY_EXPERIENCE = [
  {
    role: "Security Architect", team: "Cloud Center of Excellence (CCoE)", company: "Bühler Group", period: "Jul 2026 – Present", location: "Bengaluru",
    description: "Part of the Bühler Group Cloud Center of Excellence, the team that sets the cloud standards, guardrails and shared platforms the whole group builds on. I'm responsible for security architecture on the group's global Azure platform and Entra ID tenant.",
    highlights: [
      "Azure landing zone design: management group hierarchy, subscription structure, network topology, identity, logging and security baselines",
      "Azure Policy as Code framework: guardrails defined in code, reviewed through pull requests and rolled out consistently across subscriptions",
      "Securing the global Microsoft Entra ID tenant: Conditional Access, privileged access and identity governance",
      "Cloud security standards, reference architectures and reusable patterns for application teams",
      "Security posture management, compliance reporting and remediation with platform and workload teams",
      "Wider CCoE governance: onboarding teams to the cloud, tagging and ownership standards, and cost governance (FinOps)"
    ]
  },
  {
    role: "Enterprise Architect", previousRole: "Technology Manager - Cloud Security & Identity", period: "May 2025 – Jul 2026", company: "Ernst & Young (EY)", location: "Bengaluru",
    description: "Promoted to Enterprise Architect. Led cloud security and identity work across enterprise access programmes, privileged access automation and infrastructure governance.",
    highlights: ["Led a Zero Trust & passwordless (FIDO2 + WHfB) programme for 10,000+ users, cutting identity helpdesk tickets by 50%", "Automated PIM/JIT lifecycle removing standing access for 200+ admin accounts", "Terraform-enforced RBAC model aligned to ICFR - audit findings down 30%, full SoD compliance"]
  },
  {
    role: "Senior Consultant - Identity & Security", company: "Concentrix (Microsoft Partner)", period: "Aug 2023 – May 2025", location: "Pune",
    description: "Global Delivery Hub architect for multi-region enterprise identity and cloud designs.",
    highlights: ["Designed and led passwordless & Conditional Access rollouts for 100,000+ users across 50+ enterprises", "Migrated 40,000+ machines off on-prem SCCM to cloud-first update management", "Led 20+ WAF/CAF reviews that cut cloud costs by 15–20%"]
  },
  {
    role: "Lead Consultant - Cloud & Identity", company: "Allyis (Microsoft Partner)", period: "Jun 2021 – Aug 2023", location: "Hyderabad",
    description: "Led a global team of 10+ engineers on the Microsoft Amplify Programme.",
    highlights: ["KQL & Azure Workbooks observability - MTTR improved by 60%", "Azure Firewall & hub-spoke designs protecting 1,000+ VMs", "98% on-time delivery; user onboarding effort cut by 70% via automation"]
  },
  {
    role: "Senior Azure Engineer", company: "Convergys (Microsoft Partner)", period: "Jan 2017 – Jun 2021", location: "Bengaluru",
    description: "Azure solutions for Microsoft Worldwide Learning enterprise customers.",
    highlights: ["Contributed to $1M+ in Azure Consumed Revenue", "Power Automate & Power BI pipelines saving 1,800+ manual hours a year"]
  },
  {
    role: "Technical Support Specialist", company: "Lenovo", period: "May 2015 – Aug 2016", location: "Bengaluru",
    description: "Tier-2 commercial support for IT heads of major enterprise accounts across global data-centre dispatches.",
    highlights: []
  }
];

// Accent colours per project, readable in both themes
export const TONES = {
  blue: { icon: "bg-blue-500/10 text-blue-600 dark:text-blue-400", dot: "bg-blue-500" },
  emerald: { icon: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400", dot: "bg-emerald-500" },
  violet: { icon: "bg-violet-500/10 text-violet-600 dark:text-violet-400", dot: "bg-violet-500" },
  amber: { icon: "bg-amber-500/10 text-amber-600 dark:text-amber-400", dot: "bg-amber-500" },
  red: { icon: "bg-red-500/10 text-red-600 dark:text-red-400", dot: "bg-red-500" },
  cyan: { icon: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400", dot: "bg-cyan-500" },
  pink: { icon: "bg-pink-500/10 text-pink-600 dark:text-pink-400", dot: "bg-pink-500" },
  sky: { icon: "bg-sky-500/10 text-sky-600 dark:text-sky-400", dot: "bg-sky-500" },
  orange: { icon: "bg-orange-500/10 text-orange-600 dark:text-orange-400", dot: "bg-orange-500" },
  indigo: { icon: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400", dot: "bg-indigo-500" }
};

// Flagship platforms - large cards
export const FEATURED_PROJECTS = [
  {
    title: "EntraGuard", value: "Makes identity risk reviewable through findings tied to affected objects, evidence and remediation guidance.", tagline: "Identity Security Posture Management", status: "Open source", tone: "emerald", icon: Fingerprint,
    summary: "Continuously assesses a Microsoft Entra ID tenant. Every finding comes with the risk in plain English, step-by-step remediation, affected objects and evidence.",
    // Pull count is the API image on Docker Hub (964 on 23 Oct 2026); each install pulls both images, so they aren't added together
    metrics: ["115 checks", "12 security domains", "NIST · CIS · ISO mapped", "950+ pulls · Oct 2026"],
    highlights: ["Conditional Access, MFA, PIM, guest access, break-glass and app & service principal hygiene", "Scans in under 5 minutes, scheduled daily", "Exceptions workflow and effort-based remediation plans", "Multi-arch Docker images (amd64 / arm64)"],
    tech: ["Python", "FastAPI", "Celery", "React", "PostgreSQL", "Docker"],
    github: "https://github.com/jahmed-cloud/entra-guard", demo: "https://hub.docker.com/r/jahmed22/entra-guard-api"
  },
  {
    title: "Azure Resource Guardian", value: "Connects configuration, governance and cost findings with an approval process for remediation.", tagline: "Cloud governance and resource assessment", status: "Open source · v0.2", tone: "violet", icon: Radar,
    summary: "Scans Azure environments for idle resources, policy gaps, identity hygiene issues and Terraform drift. Remediation requires approval.",
    metrics: ["76 scanners", "Savings per resource", "SARIF / JUnit CI gates"],
    highlights: ["20+ orphan and idle resource checks across compute, network, storage and databases", "Monthly and annual savings projections from Azure Cost Management", "\"What governs this resource?\" Azure Policy analysis", "CAF + Zero Trust governance scoring"],
    tech: ["Python 3.12", "FastAPI", "React", "Celery", "PostgreSQL", "Resource Graph"],
    github: "https://github.com/jahmed-cloud/ARG", demo: ""
  },
  {
    title: "AZPaC", value: "Makes policy changes traceable and repeatable, with explicit ownership and expiry for exceptions.", tagline: "Azure Policy as Code", status: "Open source", tone: "amber", icon: ScrollText,
    summary: "Manages Azure Policy definitions, initiatives and assignments in Terraform, with changes reviewed through pull requests. Exemptions have an owner and an expiry date.",
    metrics: ["Audit → enforce in one word", "Nightly drift checks", "Least-privilege pipelines"],
    highlights: ["Automatic effect downgrade in audit mode (Deny → Audit, DINE → AINE)", "Built-in and custom definitions side by side", "Azure DevOps pipelines for definitions, drift and remediation", "Separate service principals per pipeline"],
    tech: ["Terraform", "Azure Policy", "Azure DevOps"],
    github: "https://github.com/jahmed-cloud/AZPaC", demo: ""
  },
  {
    title: "TrustBench", value: "Gives engineers a safe place to learn single sign-on by configuring, breaking and fixing real flows.", tagline: "SSO training lab for Entra ID", status: "Open source", tone: "sky", icon: FlaskConical,
    summary: "A Docker-based workbench for practising single sign-on with Microsoft Entra ID and an offline Keycloak. Configure each protocol, run every flow and see what goes over the wire.",
    metrics: ["26 guided labs", "OIDC · OAuth 2.0 · SAML · Kerberos · SCIM", "amd64 / arm64 images"],
    highlights: ["Token and SAML assertion inspectors with validation checklists", "Sign-in debugger for AADSTS errors, tokens and SAML messages", "One-click Entra ID app setup and break-it drills in a test tenant", "Live protocol trace with redacted export, and one-click reset"],
    tech: ["TypeScript", "Docker", "Keycloak", "Microsoft Entra ID", "Caddy"],
    github: "https://github.com/jahmed-cloud/TrustBench", demo: ""
  },
  {
    title: "TenantWarden", value: "Designed to bring scattered security signals into a shared investigation workflow.", tagline: "Microsoft 365 security monitoring", status: "In development", tone: "blue", icon: Activity,
    summary: "Self-hosted, multi-tenant security monitoring for Microsoft 365. Pulls signals from Microsoft Graph, Entra ID Protection, Intune, Defender XDR and Purview, plus endpoint agents, into one real-time dashboard.",
    metrics: ["Graph collection every 15 min", "60s alert rules", "Windows · Linux · macOS agents"],
    highlights: ["Risky users, sign-ins, Secure Score, Conditional Access and Defender incidents per tenant", "Alert engine with acknowledge/resolve workflow and z-score anomaly detection", "Go endpoint agent over mTLS: event logs, services, BitLocker, pending updates", "Alerts to Teams, Slack, Email, Webhook and PagerDuty"],
    tech: ["ASP.NET Core 9", "React + TS", "Node.js", "Go", "PostgreSQL", "ClickHouse", "Redis"],
    github: "https://github.com/jahmed-cloud/TenantWarden", demo: ""
  },
  {
    title: "Entra MFA & TAP Portal", value: "Places sensitive helpdesk actions behind explicit approval, protected server permissions and an audit record.", tagline: "Approval-driven MFA reset & Temporary Access Pass", status: "In development", tone: "cyan", icon: KeyRound,
    summary: "Resets MFA methods and issues Temporary Access Passes through an approval workflow. Privileged Graph scopes never reach the browser, and every action is audited.",
    metrics: ["Single / dual approval", "On-Behalf-Of to Graph", "Append-only audit"],
    highlights: ["MSAL sign-in with PKCE and group-derived permissions", "Manager-first approval with security-admin fallback and escalation", "Teams, Slack, webhook and SMTP notifications", "Horizontally scalable worker with Postgres leader election"],
    tech: ["ASP.NET Core 9", "React 19", "Fluent UI", "PostgreSQL", "Redis"],
    github: "", demo: ""
  },
  {
    title: "Privileged Access Workstations", value: "Separates privileged administration from everyday device use and makes workstation baselines repeatable.", tagline: "PAW architecture & delivery", status: "Architect", tone: "red", icon: Lock,
    summary: "I architect Privileged Access Workstation programmes and have helped many organisations design and build them, physical and Azure Virtual Desktop, so admin roles can only be used from hardened, locked-down devices.",
    metrics: ["PAW architecture & design", "Physical & AVD-based PAWs", "Baselines delivered as code"],
    highlights: ["Device isolation, Conditional Access, compliance, AppLocker & WDAC, Autopilot and scope tags", "Scenario designs for AVD, physical, cloud-only, pilot and compromise recovery", "Eligible-only PIM roles and break-glass alerting", "Rollouts delivered as version-controlled code, with dry runs and drift detection"],
    tech: ["Intune", "Entra ID", "Conditional Access", "PowerShell", "Terraform", "AVD"],
    github: "", demo: "", cta: { href: "#contact", text: "Talk to me about PAW" }
  }
];

// One-line positioning shown at the top of the page
export const POSITIONING = "I design security controls people can operate.";

// What I'm building right now (shown in the hero grid)
export const NOW_BUILDING = { title: "TenantWarden", note: "Self-hosted security monitoring for Microsoft 365" };

// The problem each flagship project solves, shown before what it does
export const PROJECT_PROBLEMS = {
  "EntraGuard": "Entra ID tenants drift: stale guests, weak Conditional Access, standing admin roles. Finding them by hand takes days.",
  "Azure Resource Guardian": "Azure estates collect idle resources, unowned costs and Azure Policy blind spots that nobody is looking at.",
  "AZPaC": "Portal-based policy changes can be difficult to review and reproduce consistently; exemptions need clear ownership and expiry.",
  "TrustBench": "Single sign-on is hard to learn safely: breaking a real tenant is risky, and protocol errors are hard to read.",
  "TenantWarden": "Microsoft 365 security signals are spread across half a dozen admin portals, so incidents are spotted late.",
  "Entra MFA & TAP Portal": "Helpdesk MFA resets are a favourite target for social engineering, and are often done with too much access.",
  "Privileged Access Workstations": "Admins doing privileged work from the same laptop they use for email and browsing."
};

// How I work - each principle points to where it shows up in my work
export const PRINCIPLES = [
  { title: "Least privilege, by default", text: "Standing admin access is a liability. Roles are eligible, not active; elevation is just-in-time; privileged work happens on hardened devices.", seenIn: ["PIM / JIT at EY", "PAW programmes"] },
  { title: "Policy is code, and code gets reviewed", text: "Access controls, role assignments and infrastructure policies change through reviewed code, with history and rollback.", seenIn: ["AZPaC", "Terraform RBAC"] },
  { title: "Audit before you enforce", text: "Measure first. The list of things that fail is the list of work to do before switching enforcement on.", seenIn: ["AZPaC", "EntraGuard"] },
  { title: "Exceptions expire", text: "Every exemption has an owner and an end date, so a temporary exception can't quietly become permanent.", seenIn: ["AZPaC", "EntraGuard"] }
];

// Smaller tools & utilities - compact list
export const MORE_PROJECTS = [
  { title: "CloudSkills", description: "Azure architecture and FinOps reviews from an MCP server or CLI, exported as HTML, JSON and Mermaid reports.", icon: Bot, tone: "pink", tech: ["Node.js", "MCP", "Resource Graph"], link: "" },
  { title: "Entra Helpdesk Portal", description: "Keeps Tier 1/2 support out of the Entra admin centre, with mandatory ticket numbers and a full audit log.", icon: LifeBuoy, tone: "sky", tech: ["Python", "Microsoft Graph", "Docker"], link: "https://github.com/jahmed-cloud/entra-helpdesk" },
  { title: "Entra ID Environment Teardown", description: "Safely resets an Entra ID tenant with a domain safety lock, protected break-glass accounts and dry runs.", icon: Eraser, tone: "red", tech: ["PowerShell", "Microsoft Graph"], link: "https://github.com/jahmed-cloud/Entra-ID-Environment-Teardown" },
  { title: "PIM Role Assignment Export", description: "Exports every active and eligible PIM role assignment for access reviews and audits.", icon: ShieldCheck, tone: "blue", tech: ["PowerShell", "Graph SDK"], link: "https://github.com/jahmed-cloud/EntraID" },
  { title: "OpenPrint Server", description: "Docker-based CUPS print server for Raspberry Pi and Linux with a secure admin dashboard.", icon: Printer, tone: "orange", tech: ["Python", "Flask", "CUPS", "Docker"], link: "https://github.com/jahmed-cloud/OpenPrint-Server" },
  { title: "Jahmed MotoHub", description: "Containerised web app for my riding club, with rider management and automated CI/CD.", icon: Bike, tone: "amber", tech: ["Python", "Flask", "Docker"], link: "https://motohub.jahmed.cloud" },
  { title: "AVD Monitor", description: "KQL queries for Azure Monitor and Log Analytics to troubleshoot Azure Virtual Desktop.", icon: Server, tone: "indigo", tech: ["KQL", "Azure Monitor"], link: "https://github.com/jahmed-cloud/AVD-Monitor" }
];



// ==========================================
// 4. STORY-STYLE CONTENT (hero, selected work, toolkit, questions)
// ==========================================
// The big hero sentence. Words in { em } are set in italic serif.
export const HERO_STATEMENT = ["I help organizations adopt the cloud ", { em: "securely" }, ", govern it at ", { em: "scale" }, " and keep costs under ", { em: "control" }, "."];

export const HERO_INTRO = "Security architect with 10+ years in cloud and identity. At Bühler Group I'm part of the Cloud Center of Excellence, designing Azure landing zones and the Azure Policy as Code framework and securing the global Entra ID tenant. I turn business priorities and risk into practical architecture, clear guardrails and controls teams can operate.";

export const NOW_LINES = [
  { label: "Now", text: "Security Architect, Cloud Center of Excellence · Bühler Group" },
  { label: "Also", text: "Open-source tools for Entra ID and Azure governance" },
  { label: "Before", text: "Enterprise Architect · EY" }
];

const job = (company) => MY_EXPERIENCE.find(j => j.company === company) || { highlights: [] };
const paw = FEATURED_PROJECTS.find(p => p.title === "Privileged Access Workstations");

// Expandable rows in "Selected work", newest first
export const SELECTED_WORK = [
  {
    title: "Paved roads, not roadblocks", summary: "Landing zones, policy as code and the global tenant at Bühler Group", period: "2026 – now",
    role: "Security Architect", at: "Bühler Group · Cloud Center of Excellence",
    stack: ["Azure", "Azure Policy", "Terraform", "Entra ID", "Landing zones"],
    points: job("Bühler Group").highlights
  },
  {
    title: "Zero Trust & privileged access", summary: "Passwordless sign-in and just-in-time admin at EY", period: "2025 – 2026",
    role: "Enterprise Architect, promoted from Technology Manager", at: "Ernst & Young (EY)",
    stack: ["Entra ID", "Conditional Access", "FIDO2", "Windows Hello", "PIM", "Terraform"],
    points: job("Ernst & Young (EY)").highlights
  },
  {
    title: "Privileged Access Workstations", summary: "PAW programmes, physical and Azure Virtual Desktop", period: "Architect",
    role: "PAW architect", at: "Many organisations",
    stack: paw ? paw.tech : [],
    points: paw ? [paw.summary, ...paw.highlights] : []
  },
  {
    title: "Enterprise identity at scale", summary: "Passwordless and Conditional Access for 50+ enterprises", period: "2023 – 2025",
    role: "Senior Consultant, Identity & Security", at: "Concentrix (Microsoft Partner)",
    stack: ["Entra ID", "Conditional Access", "Passwordless", "Azure", "WAF / CAF"],
    points: job("Concentrix (Microsoft Partner)").highlights
  },
  {
    title: "Microsoft Amplify Programme", summary: "Observability and network security for Azure estates", period: "2021 – 2023",
    role: "Lead Consultant, Cloud & Identity", at: "Allyis (Microsoft Partner)",
    stack: ["KQL", "Azure Workbooks", "Azure Firewall", "Hub-spoke networking"],
    points: ["Led a global team of 10+ engineers", ...job("Allyis (Microsoft Partner)").highlights]
  },
  {
    title: "Microsoft Worldwide Learning", summary: "Azure solutions for enterprise customers", period: "2017 – 2021",
    role: "Senior Azure Engineer", at: "Convergys (Microsoft Partner)",
    stack: ["Azure", "Power Automate", "Power BI"],
    points: job("Convergys (Microsoft Partner)").highlights
  }
];

export const TOOLKIT = [
  { label: "Identity", items: ["Entra ID", "Conditional Access", "PIM / JIT", "FIDO2 & Windows Hello", "Identity governance"] },
  { label: "Azure", items: ["Landing zones", "Azure Firewall", "Hub-spoke networking", "Azure Virtual Desktop"] },
  { label: "Governance", items: ["Azure Policy", "Policy as code", "CAF / WAF", "FinOps", "AI governance"] },
  { label: "Automation", items: ["Terraform", "PowerShell", "Python", "Azure DevOps", "Docker"] },
  { label: "Operations", items: ["KQL", "Azure Monitor", "Azure Workbooks", "Microsoft Graph", "Intune"] }
];

// Questions and answers. Also published as FAQPage structured data and in llms-full.txt.
export const FAQ = [
  { q: "Who is Junaid Ahmed?", a: "Junaid Ahmed is a Security Architect in the Cloud Center of Excellence at Bühler Group, based in Bengaluru, India. Junaid has 10+ years in cloud and identity security, with earlier roles at EY, Concentrix, Allyis and Convergys, and holds SC-100, AZ-305, CISM and Microsoft Certified Trainer (MCT)." },
  { q: "What does a Cloud Center of Excellence do?", a: "A Cloud Center of Excellence (CCoE) is the team that sets how a company uses the cloud: standards, guardrails, shared platforms such as landing zones, identity and access, cost governance, and support for teams moving workloads to the cloud. In the Bühler Group CCoE, Junaid covers security architecture for Azure and the global Entra ID tenant." },
  { q: "Which platforms and tools does Junaid work with?", a: "Microsoft Azure and Entra ID. Day to day that means Azure Policy, landing zones, Conditional Access, PIM, Intune, Terraform, PowerShell, Python, KQL and Azure DevOps." },
  { q: "What has Junaid built?", a: "Open-source tools for identity and cloud governance: EntraGuard (Entra ID posture management with 115 checks), Azure Resource Guardian (76 scanners for waste, policy gaps and drift) AZPaC (Azure Policy as Code in Terraform) and TrustBench (a Docker-based SSO training lab for Entra ID). TenantWarden and an Entra MFA & TAP portal are in development." },
  { q: "Does Junaid design Privileged Access Workstations?", a: "Yes. Junaid architects Privileged Access Workstation programmes and has helped many organisations design and build them, physical and Azure Virtual Desktop, so admin roles can only be used from hardened devices." },
  { q: "How can I contact Junaid?", a: "Email iam@jahmed.cloud or connect on LinkedIn at linkedin.com/in/iamjahmed." }
];

// ==========================================
// 5. SIMPLE PAGE: same words as the LinkedIn About section
// ==========================================
export const PAGE_TITLE = "Azure Cloud Security Architect · Identity Architect";
export const WHAT_I_BRING = [
  { label: "Secure foundations", text: "Azure landing zones and guardrails that scale across many teams" },
  { label: "Identity and access", text: "designed and led passwordless and Conditional Access rollouts for 100,000+ users across 50+ enterprises" },
  { label: "Privileged access", text: "no standing admin rights, using PIM and secure admin workstations (PAW)" },
  { label: "Cloud cost", text: "led 20+ Azure reviews that cut costs by 15-20% by finding and removing waste" },
  { label: "Safe AI adoption", text: "governed AI rollouts with clear ownership, controlled data access and human oversight" }
];
export const ABOUT_CLOSE = "I work with security, engineering and business leaders to turn risk into simple controls their teams can run.";

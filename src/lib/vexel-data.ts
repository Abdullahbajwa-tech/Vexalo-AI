export interface NavLinkItem {
  label: string;
  href: string;
}

export interface StudioMetric {
  value: string;
  label: string;
}

export interface EngineeringPillar {
  id: string;
  index: string;
  title: string;
  description: string;
  spec: string;
}

export interface VexelProductVertical {
  id: string;
  name: string;
  modules: string[];
  shortName: string;
  industry: string;
  tagline: string;
  price: string;
  turnaround: string;
  capabilities: string[];
  samplePrompt: string;
  sampleResponse: string;
  bookingOutcome: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  deliverable: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Vision", href: "#vision" },
  { label: "Products", href: "#products" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Enterprise", href: "#enterprise" },
  { label: "About", href: "#about" },
];

export const STUDIO_METRICS: StudioMetric[] = [
  { value: "24/7", label: "Autonomous Reception & Intake" },
  { value: "7 Days", label: "Custom Deployment Turnaround" },
  { value: "5+ Verticals", label: "Industry-Specific AI Models" },
];

export const ENGINEERING_PILLARS: EngineeringPillar[] = [
  {
    id: "voice-chat",
    index: "01",
    title: "Conversational Voice & Chat Agents",
    description:
      "Custom-trained AI receptionists that answer complex domain questions, qualify leads, and handle customer inquiries around the clock.",
    spec: "Sub-second latency · Multi-channel voice & web",
  },
  {
    id: "scheduling-sync",
    index: "02",
    title: "Autonomous Scheduling & Workflow Sync",
    description:
      "End-to-end appointment booking, calendar synchronization, and CRM intake without human bottlenecks.",
    spec: "Real-time availability · Zero double-bookings",
  },
  {
    id: "white-label",
    index: "03",
    title: "White-Label & Vertical AI Infrastructure",
    description:
      "Dedicated, brand-aligned AI deployments built for agencies, clinics, real estate firms, and professional practices.",
    spec: "Isolated tenants · Custom domain & voice",
  },
];

export const VEXEL_VERTICALS: VexelProductVertical[] = [
  {
    id: "dental",
    name: "SmileDesk",
    modules: ["ChairFill", "Recall AI"],
    shortName: "SmileDesk",
    industry: "Dental Clinics & Orthodontics",
    tagline:
      "Patient triage, treatment FAQs, automated chair booking (ChairFill) & patient reactivation (Recall AI).",
    price: "From $49/mo",
    turnaround: "7 Days",
    capabilities: [
      "SmileDesk AI: Emergency vs. routine patient triage & FAQs",
      "ChairFill: Direct dental chair & hygienist scheduling",
      "Recall AI: Automated overdue hygiene & follow-up reactivation",
    ],
    samplePrompt:
      "Hi, I chipped a molar this morning and I'm in pain. Do you have any openings today?",
    sampleResponse:
      "I can prioritize an emergency exam for you today via ChairFill. Dr. Patel has a 2:30 PM opening—shall I reserve that and send your intake form?",
    bookingOutcome: "SmileDesk · ChairFill Confirmed 2:30 PM · Recall Synced",
  },
  {
    id: "realty",
    name: "KeyDesk",
    modules: ["LeadKey", "Showing AI"],
    shortName: "KeyDesk",
    industry: "Real Estate Brokerages & Property Groups",
    tagline:
      "24/7 buyer & renter qualification (LeadKey) and automated property viewing scheduling (Showing AI).",
    price: "From $99/mo",
    turnaround: "7 Days",
    capabilities: [
      "KeyDesk Core: Multi-listing availability & neighborhood Q&A",
      "LeadKey: Budget, timeline & pre-approval qualification",
      "Showing AI: Automated agent calendar & property tour booking",
    ],
    samplePrompt:
      "Is the 3-bedroom townhouse on Oakridge still available to tour this weekend?",
    sampleResponse:
      "Yes, 412 Oakridge is available. LeadKey just needs your timeline and pre-approval status, and Showing AI can lock in Saturday at 11:00 AM.",
    bookingOutcome: "KeyDesk · LeadKey Qualified · Showing AI Sat 11:00 AM",
  },
  {
    id: "aesthetics",
    name: "GlowDesk",
    modules: ["BookBeauty"],
    shortName: "GlowDesk",
    industry: "MedSpas, Dermatology & Luxury Salons",
    tagline:
      "Treatment menu concierge, pre-care screening & instant aesthetic booking (BookBeauty).",
    price: "From $69/mo",
    turnaround: "7 Days",
    capabilities: [
      "GlowDesk Concierge: Treatment menu & package recommendations",
      "Pre-Care Screening: Contraindication & recovery guidance",
      "BookBeauty: Deposit-ready consultation & treatment booking",
    ],
    samplePrompt:
      "I'm interested in microneedling before an event next Friday—is there downtime?",
    sampleResponse:
      "Expect 24–48 hours of mild redness, so booking early this week is ideal. BookBeauty has a consultation or treatment slot open tomorrow at 1:00 PM.",
    bookingOutcome: "GlowDesk · Pre-Screened · BookBeauty Confirmed",
  },
  {
    id: "legal",
    name: "CaseDesk",
    modules: ["Counsel AI", "Intake Pro"],
    shortName: "CaseDesk",
    industry: "Law Firms & Advisory Practices",
    tagline:
      "Confidential client intake (Intake Pro), conflict screening & consultation routing (Counsel AI).",
    price: "From $119/mo",
    turnaround: "7 Days",
    capabilities: [
      "CaseDesk Core: Practice-area routing & encrypted matter logs",
      "Intake Pro: Structured conflict-check & case categorization",
      "Counsel AI: Automated partner consultation scheduling & briefs",
    ],
    samplePrompt:
      "I need to speak with an attorney regarding a commercial lease dispute in Austin.",
    sampleResponse:
      "Understood. Intake Pro will log your entity and opposing party for a conflict check, then Counsel AI will schedule a confidential 20-minute partner consult.",
    bookingOutcome: "CaseDesk · Intake Pro Logged · Counsel AI Scheduled",
  },
  {
    id: "agency",
    name: "Vexalo Partners",
    modules: ["WhiteDesk", "Resell"],
    shortName: "Vexalo Partners",
    industry: "Marketing Agencies & AI Partners",
    tagline:
      "Multi-tenant white-label AI infrastructure (WhiteDesk) & wholesale partner resale engine (Resell).",
    price: "From $249/mo",
    turnaround: "7 Days",
    capabilities: [
      "Vexalo Partners: Dedicated onboarding & engineering SLA",
      "WhiteDesk: Full white-label branding under your agency domain",
      "Resell: Multi-client deployment with wholesale partner margins",
    ],
    samplePrompt:
      "We manage 14 dental and medspa clients and want to offer AI reception under our own brand.",
    sampleResponse:
      "WhiteDesk provisions isolated client agents under your agency domain in days, while Resell manages wholesale margins and multi-tenant billing.",
    bookingOutcome: "Vexalo Partners · WhiteDesk Active · Resell Enabled",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Domain Training & Knowledge Ingestion",
    description:
      "We ingest your treatment menus, pricing, policies, tone of voice, and qualification rules into a deterministic domain model.",
    deliverable: "Verified Knowledge Graph",
  },
  {
    step: "02",
    title: "Custom UI & Voice/Chat Integration",
    description:
      "We engineer your branded web widget, inbound voice agent, and bi-directional calendar/CRM webhooks with zero friction.",
    deliverable: "Production Agent & Sync",
  },
  {
    step: "03",
    title: "Live Deployment in 7 Days + Monthly Management",
    description:
      "Your system launches in 7 days, backed by ongoing prompt tuning, call quality audits, and SLA-backed monthly management.",
    deliverable: "Managed 24/7 Operations",
  },
];

export const FOOTER_LINKS: NavLinkItem[] = [
  { label: "Products", href: "/#products" },
  { label: "Capabilities", href: "/#capabilities" },
  { label: "Partner Program", href: "/#enterprise" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/vexalo-ai/" },
  { label: "Contact", href: "/#about" },
];

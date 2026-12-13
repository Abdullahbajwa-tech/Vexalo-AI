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

export interface SlotFlowVertical {
  id: string;
  name: string;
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

export const SLOTFLOW_VERTICALS: SlotFlowVertical[] = [
  {
    id: "dental",
    name: "SlotFlow Dental",
    shortName: "Dental",
    industry: "Dental Clinics & Orthodontics",
    tagline: "Patient triage, treatment FAQs & automated chair booking",
    price: "From $49/mo",
    turnaround: "7 Days",
    capabilities: [
      "Emergency vs. routine patient triage",
      "Insurance & treatment FAQ resolution",
      "Direct dental chair & hygienist scheduling",
    ],
    samplePrompt:
      "Hi, I chipped a molar this morning and I'm in pain. Do you have any openings today?",
    sampleResponse:
      "I can prioritize an emergency exam for you today. Dr. Patel has a 2:30 PM chair opening—shall I reserve that and send your intake form?",
    bookingOutcome: "Confirmed · Emergency Chair 2 · SMS Intake Sent",
  },
  {
    id: "realty",
    name: "SlotFlow Realty",
    shortName: "Realty",
    industry: "Real Estate Brokerages & Property Groups",
    tagline: "24/7 buyer/renter qualification & property viewing scheduling",
    price: "From $99/mo",
    turnaround: "7 Days",
    capabilities: [
      "Budget, timeline & pre-approval qualification",
      "Multi-listing availability & neighborhood Q&A",
      "Automated agent calendar & CRM lead sync",
    ],
    samplePrompt:
      "Is the 3-bedroom townhouse on Oakridge still available to tour this weekend?",
    sampleResponse:
      "Yes, 412 Oakridge is available. Are you pre-approved or purchasing with cash? I have viewing windows Saturday at 11:00 AM or Sunday at 1:30 PM.",
    bookingOutcome: "Qualified Lead · Viewing Set Sat 11:00 AM · CRM Synced",
  },
  {
    id: "aesthetics",
    name: "SlotFlow Aesthetics",
    shortName: "Aesthetics",
    industry: "MedSpas, Dermatology & Luxury Salons",
    tagline: "Treatment menu concierge & pre-care booking for MedSpas & Salons",
    price: "From $69/mo",
    turnaround: "7 Days",
    capabilities: [
      "Contraindication & pre-care screening",
      "Treatment menu & package recommendations",
      "Deposit-ready consultation booking",
    ],
    samplePrompt:
      "I'm interested in microneedling before an event next Friday—is there downtime?",
    sampleResponse:
      "Expect 24–48 hours of mild redness, so booking early this week is ideal. Would you like a 15-minute consultation or direct treatment slot tomorrow?",
    bookingOutcome: "Pre-Screened · Consultation Booked · Pre-Care Sent",
  },
  {
    id: "legal",
    name: "SlotFlow Legal",
    shortName: "Legal",
    industry: "Law Firms & Advisory Practices",
    tagline: "Confidential client intake & consultation routing for Law & Consulting",
    price: "From $119/mo",
    turnaround: "7 Days",
    capabilities: [
      "Structured conflict-check & case categorization",
      "Practice-area attorney routing",
      "Encrypted intake summary to partner inbox",
    ],
    samplePrompt:
      "I need to speak with an attorney regarding a commercial lease dispute in Austin.",
    sampleResponse:
      "Understood. I'll collect your entity name and opposing party for a quick conflict check, then schedule a confidential 20-minute consult with our commercial partner.",
    bookingOutcome: "Conflict Check Logged · Partner Consult Scheduled",
  },
  {
    id: "agency",
    name: "SlotFlow Agency (White-Label)",
    shortName: "Agency",
    industry: "Marketing Agencies & AI Partners",
    tagline: "Multi-tenant AI receptionist infrastructure for marketing agencies",
    price: "From $249/mo",
    turnaround: "7 Days",
    capabilities: [
      "Full white-label branding under your agency",
      "Unified multi-client deployment & billing",
      "Dedicated onboarding & engineering support",
    ],
    samplePrompt:
      "We manage 14 dental and medspa clients and want to offer AI reception under our own brand.",
    sampleResponse:
      "Your agency workspace provisions isolated client agents in days—complete with custom domain, branded voice/chat widgets, and wholesale partner margins.",
    bookingOutcome: "Multi-Tenant Workspace Ready · Partner Margin Active",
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
  { label: "SlotFlow", href: "/slotflow" },
  { label: "Partner Program", href: "/#enterprise" },
  { label: "Contact", href: "/#about" },
];

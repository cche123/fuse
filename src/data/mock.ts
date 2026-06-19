export type TicketSeverity = "critical" | "high" | "medium" | "low";
export type TicketStatus = "open" | "dispatched" | "in_progress" | "pending_parts" | "resolved";

export interface Ticket {
  id: string;
  title: string;
  site: string;
  siteCode: string;
  type: "emergency" | "preventive" | "commissioning" | "inspection";
  severity: TicketSeverity;
  status: TicketStatus;
  trade: string;
  technician?: string;
  slaMinutesRemaining: number;
  createdAt: string;
  asset: string;
  description: string;
  margin?: number;
}

export interface Site {
  id: string;
  name: string;
  code: string;
  city: string;
  state: string;
  tier: "Tier III" | "Tier IV" | "Tier II";
  activeTickets: number;
  riskLevel: "high" | "medium" | "low";
  lat: number;
  lng: number;
}

export interface Technician {
  id: string;
  name: string;
  company: string;
  certifications: string[];
  utilization: number;
  status: "available" | "on_site" | "en_route" | "off_duty";
  currentSite?: string;
}

export interface AIRecommendation {
  id: string;
  title: string;
  summary: string;
  impact: string;
  priority: "high" | "medium" | "low";
  category: string;
  expanded?: string;
}

export interface ActivityItem {
  id: string;
  time: string;
  action: string;
  actor: string;
  detail: string;
}

export const summaryMetrics = {
  activeTickets: { value: 47, trend: 8, trendLabel: "12 emergency, 35 PM/inspection" },
  highRiskSites: { value: 3, trend: -25, trendLabel: "Ashburn DC-7, Phoenix AZ-2, Dallas TX-4" },
  avgResponseTime: { value: 38, trend: -12, trendLabel: "Emergency avg 22m, PM avg 4.2h" },
  grossMargin: { value: 342000, trend: 4.2, trendLabel: "Target 38.5%, actual 36.8%" },
  pmCompliance: { value: 91.4, trend: 2.1, trendLabel: "14 overdue across 3 sites" },
  docCompleteness: { value: 87.2, trend: 5.8, trendLabel: "Emergency closeouts lagging — 72% on after-hours jobs" },
};

export const tickets: Ticket[] = [
  {
    id: "TKT-4821",
    title: "UPS Module B fault — load transfer required",
    site: "Equinix DC-12 Ashburn",
    siteCode: "ASH-12",
    type: "emergency",
    severity: "critical",
    status: "dispatched",
    trade: "Electrical",
    technician: "Marcus Chen",
    slaMinutesRemaining: 18,
    createdAt: "14 min ago",
    asset: "Eaton 9395 UPS — Module B",
    description: "BMS alarm UPS-12-B-FAULT. Module B reporting internal fault. Load at 78%. Redundancy N-1. Customer requesting immediate assessment before peak load window.",
    margin: 42,
  },
  {
    id: "TKT-4819",
    title: "CRAH unit 3 — supply air temp deviation",
    site: "Digital Realty PHX-2",
    siteCode: "PHX-2",
    type: "emergency",
    severity: "high",
    status: "in_progress",
    trade: "Mechanical",
    technician: "Sarah Okonkwo",
    slaMinutesRemaining: 45,
    createdAt: "32 min ago",
    asset: "Liebert DSE 250 CRAH-3",
    description: "Hot aisle temp rising in Pod C. CRAH-3 supply air 4°F above setpoint. VFD showing erratic RPM.",
    margin: 38,
  },
  {
    id: "TKT-4815",
    title: "Generator weekly exercise — failed auto transfer",
    site: "CoreSite LA-1",
    siteCode: "LA-1",
    type: "preventive",
    severity: "medium",
    status: "open",
    trade: "Electrical",
    slaMinutesRemaining: 240,
    createdAt: "2h ago",
    asset: "Caterpillar 3516C Gen Set",
    description: "Weekly exercise completed but ATS did not simulate transfer within 10s window. Requires investigation.",
    margin: 35,
  },
  {
    id: "TKT-4812",
    title: "Chiller 2 — high approach temperature",
    site: "QTS Richmond VA-3",
    siteCode: "RIC-3",
    type: "emergency",
    severity: "high",
    status: "pending_parts",
    trade: "Mechanical",
    technician: "James Rivera",
    slaMinutesRemaining: 90,
    createdAt: "1h ago",
    asset: "Trane CVHE Centrifugal Chiller-2",
    description: "Approach temp 12°F above baseline. Condenser tubes likely fouled. Parts ordered: tube cleaning kit.",
    margin: 31,
  },
  {
    id: "TKT-4808",
    title: "Quarterly switchgear IR scan",
    site: "CyrusOne DFW-4",
    siteCode: "DFW-4",
    type: "inspection",
    severity: "low",
    status: "open",
    trade: "Electrical",
    slaMinutesRemaining: 480,
    createdAt: "4h ago",
    asset: "Main Switchgear Lineup A",
    description: "Scheduled Q2 infrared thermography per MOP-E-0142. 14 panels, estimated 6hr.",
    margin: 44,
  },
  {
    id: "TKT-4805",
    title: "Leak detection — underfloor moisture alarm",
    site: "Equinix DC-7 Ashburn",
    siteCode: "ASH-7",
    type: "emergency",
    severity: "critical",
    status: "in_progress",
    trade: "Mechanical",
    technician: "David Kim",
    slaMinutesRemaining: 8,
    createdAt: "52 min ago",
    asset: "Leak Detection Zone 4B",
    description: "RLE SeaHawk panel reporting moisture at CRAC manifold. Potential condensate line failure.",
    margin: 29,
  },
];

export const sites: Site[] = [
  { id: "s1", name: "Equinix DC-12", code: "ASH-12", city: "Ashburn", state: "VA", tier: "Tier IV", activeTickets: 3, riskLevel: "high", lat: 39.04, lng: -77.49 },
  { id: "s2", name: "Equinix DC-7", code: "ASH-7", city: "Ashburn", state: "VA", tier: "Tier IV", activeTickets: 2, riskLevel: "high", lat: 39.02, lng: -77.46 },
  { id: "s3", name: "Digital Realty PHX-2", code: "PHX-2", city: "Phoenix", state: "AZ", tier: "Tier III", activeTickets: 2, riskLevel: "medium", lat: 33.45, lng: -112.07 },
  { id: "s4", name: "CoreSite LA-1", code: "LA-1", city: "Los Angeles", state: "CA", tier: "Tier III", activeTickets: 1, riskLevel: "low", lat: 34.05, lng: -118.24 },
  { id: "s5", name: "QTS Richmond VA-3", code: "RIC-3", city: "Richmond", state: "VA", tier: "Tier III", activeTickets: 1, riskLevel: "medium", lat: 37.54, lng: -77.44 },
  { id: "s6", name: "CyrusOne DFW-4", code: "DFW-4", city: "Dallas", state: "TX", tier: "Tier IV", activeTickets: 1, riskLevel: "low", lat: 32.78, lng: -96.80 },
  { id: "s7", name: "Switch LV-7", code: "LV-7", city: "Las Vegas", state: "NV", tier: "Tier IV", activeTickets: 0, riskLevel: "low", lat: 36.17, lng: -115.14 },
  { id: "s8", name: "Flexential DEN-3", code: "DEN-3", city: "Denver", state: "CO", tier: "Tier III", activeTickets: 1, riskLevel: "low", lat: 39.74, lng: -104.99 },
];

export const technicians: Technician[] = [
  { id: "t1", name: "Marcus Chen", company: "Electrical", certifications: ["NETA Level III", "UPS Specialist"], utilization: 92, status: "en_route", currentSite: "ASH-12" },
  { id: "t2", name: "Sarah Okonkwo", company: "Mechanical", certifications: ["HVAC Master", "CRAC/CRAH"], utilization: 88, status: "on_site", currentSite: "PHX-2" },
  { id: "t3", name: "James Rivera", company: "Mechanical", certifications: ["Chiller Tech", "Refrigeration"], utilization: 76, status: "on_site", currentSite: "RIC-3" },
  { id: "t4", name: "David Kim", company: "Mechanical", certifications: ["Plumbing/Piping", "Leak Detection"], utilization: 85, status: "on_site", currentSite: "ASH-7" },
  { id: "t5", name: "Elena Vasquez", company: "Electrical", certifications: ["Electrical Journeyman", "Switchgear"], utilization: 71, status: "available" },
  { id: "t6", name: "Tom Bradley", company: "Electrical", certifications: ["Generator/ATS", "NETA Level II"], utilization: 68, status: "available" },
];

export const aiRecommendations: AIRecommendation[] = [
  {
    id: "r1",
    title: "Pre-position UPS spare module at ASH-12",
    summary: "Module B fault on 9395 UPS. Historical data shows 73% probability of cascade failure within 48hr.",
    impact: "Avoid $180K emergency rental + SLA penalty",
    priority: "high",
    category: "Emergency Prevention",
    expanded: "Based on Eaton 9395 failure patterns across 12 similar deployments, internal module faults precede full module failure in 73% of cases within 48 hours. Spare module SKU EAT-9395-MB is available at Richmond warehouse (2.1hr transit). Recommend immediate staging and dispatch with Marcus Chen who holds UPS specialist cert.",
  },
  {
    id: "r2",
    title: "Bundle PM visits — DFW-4 + DEN-3",
    summary: "Switchgear IR scan at DFW-4 and quarterly PM at DEN-3 share 2 certified techs and route overlap.",
    impact: "Save 6.5 labor hours, +$2,400 margin",
    priority: "medium",
    category: "Route Optimization",
    expanded: "Elena Vasquez (switchgear cert) and Tom Bradley are both available Thursday. DFW-4 IR scan (6hr) and DEN-3 quarterly PM (4hr) are 90 miles apart on I-25 corridor. Combined dispatch reduces windshield time by 3.2hr and eliminates second mobilization charge.",
  },
  {
    id: "r3",
    title: "Escalate chiller repeat failure — RIC-3",
    summary: "Chiller-2 has had 3 approach temp events in 90 days. Root cause likely beyond tube cleaning.",
    impact: "Prevent $45K unplanned outage",
    priority: "high",
    category: "Asset Risk",
    expanded: "Pattern analysis: approach temperature excursions at 45, 62, and now 90 days. Tube cleaning addressed symptoms but not cause. Recommend refrigerant analysis, motor bearing vibration test, and controls calibration audit. Similar Trane CVHE units at PHX-2 required condenser water treatment program adjustment.",
  },
  {
    id: "r4",
    title: "Change order opportunity — LA-1 generator ATS",
    summary: "Failed transfer test may require ATS contactor replacement not in original PM scope.",
    impact: "Estimated $8,500–$12,000 CO",
    priority: "medium",
    category: "Revenue Capture",
    expanded: "Weekly exercise failure on ATS transfer timing typically indicates worn main contacts or control relay degradation. Scope of original PM covers exercise only. Recommend site walk with customer to assess ATS condition and prepare change order before parts procurement.",
  },
];

export const recentActivity: ActivityItem[] = [
  { id: "a1", time: "2m ago", action: "AI triage completed", actor: "Fuse AI", detail: "TKT-4821 classified as Critical/Electrical — dispatch recommended" },
  { id: "a2", time: "8m ago", action: "Technician dispatched", actor: "Dispatch", detail: "Marcus Chen en route to ASH-12 — ETA 14 min" },
  { id: "a3", time: "15m ago", action: "MOP approved", actor: "J. Patterson", detail: "MOP-E-0891 UPS module replacement — ready for field execution" },
  { id: "a4", time: "22m ago", action: "Field closeout", actor: "Sarah Okonkwo", detail: "TKT-4810 resolved — CRAH filter replacement, AI summary sent to customer" },
  { id: "a5", time: "34m ago", action: "Quote generated", actor: "Fuse AI", detail: "QTE-2291 switchgear retrofit — $47,200 scope, 38.2% projected margin" },
  { id: "a6", time: "1h ago", action: "PM rescheduled", actor: "Fuse AI", detail: "DEN-3 quarterly moved up 5 days — chiller trending data trigger" },
];

export const marginByJobType = [
  { type: "Emergency Response", margin: 32.4, jobs: 28 },
  { type: "Preventive Maintenance", margin: 41.2, jobs: 156 },
  { type: "Commissioning", margin: 36.8, jobs: 12 },
  { type: "Inspections", margin: 44.1, jobs: 34 },
  { type: "Retrofits", margin: 28.6, jobs: 8 },
];

export const ticketTypeSplit = [
  { name: "Emergency", value: 12, color: "#e87868" },
  { name: "Preventive", value: 22, color: "#5b9cf5" },
  { name: "Inspection", value: 8, color: "#a78bfa" },
  { name: "Commissioning", value: 5, color: "#6ecf8a" },
];

export const utilizationData = [
  { day: "Mon", utilization: 82 },
  { day: "Tue", utilization: 88 },
  { day: "Wed", utilization: 91 },
  { day: "Thu", utilization: 85 },
  { day: "Fri", utilization: 78 },
  { day: "Sat", utilization: 45 },
  { day: "Sun", utilization: 32 },
];

export const slaRiskAlerts = [
  { id: "sla1", ticket: "TKT-4805", site: "ASH-7", message: "8 min to SLA breach — leak detection", severity: "critical" as const },
  { id: "sla2", ticket: "TKT-4821", site: "ASH-12", message: "18 min to SLA breach — UPS fault", severity: "critical" as const },
  { id: "sla3", ticket: "TKT-4812", site: "RIC-3", message: "Parts delay may breach SLA — chiller", severity: "warning" as const },
];

export const changeOrderOpportunities = [
  { id: "co1", ticket: "TKT-4815", site: "LA-1", description: "ATS contactor replacement", estimate: 10500, probability: 78 },
  { id: "co2", ticket: "TKT-4812", site: "RIC-3", description: "Condenser water treatment program", estimate: 22000, probability: 65 },
  { id: "co3", ticket: "TKT-4808", site: "DFW-4", description: "Switchgear bus repair — IR findings", estimate: 34000, probability: 45 },
];

// Triage data
export interface TriageIssue {
  id: string;
  source: "email" | "work_order" | "bms_alert" | "phone";
  sourceLabel: string;
  rawInput: string;
  timestamp: string;
  classification?: string;
  severity?: TicketSeverity;
  trade?: string;
  site?: string;
  slaImpact?: string;
  rootCause?: string;
  technicianRec?: string;
  toolsParts?: string[];
  customerResponse?: string;
  confidence?: number;
}

export const triageIssues: TriageIssue[] = [
  {
    id: "tri1",
    source: "bms_alert",
    sourceLabel: "BMS / DCIM Alert",
    rawInput: "ALERT: UPS-12-B-FAULT | Site: EQ-ASH12 | Asset: Eaton 9395 Module B | Status: CRITICAL | Load: 78% | Time: 2026-06-18 14:23:07 UTC | Redundancy: N-1",
    timestamp: "14 min ago",
  },
  {
    id: "tri2",
    source: "email",
    sourceLabel: "Customer Email",
    rawInput: "From: ops@digitalrealty.com\nSubject: URGENT — Hot aisle temps Pod C\n\nWe're seeing supply air temps 4 degrees above setpoint on CRAH-3. Hot aisle is climbing. Need someone on site ASAP. Contact: Mike Torres, 602-555-0142",
    timestamp: "32 min ago",
  },
  {
    id: "tri3",
    source: "phone",
    sourceLabel: "After-Hours Call Summary",
    rawInput: "Caller: Security desk, CoreSite LA-1\nDuration: 4:32\n\nGenerator weekly test ran but building didn't transfer. Lights flickered during exercise. Generator ran for full 30 min but ATS didn't kick over. Need tech first thing tomorrow, customer wants root cause before next exercise.",
    timestamp: "2h ago",
  },
  {
    id: "tri4",
    source: "work_order",
    sourceLabel: "Work Order Portal",
    rawInput: "WO# DR-2026-0847 | Priority: Standard | Site: CyrusOne DFW-4 | Requested: Quarterly switchgear IR scan per contract SOW section 4.2 | Preferred date: June 24 | Contact: Facility Manager — Lisa Park",
    timestamp: "4h ago",
  },
];

export const triageResults: Record<string, Partial<TriageIssue>> = {
  tri1: {
    classification: "UPS Module Failure",
    severity: "critical",
    trade: "Electrical — UPS Specialist",
    site: "Equinix DC-12 Ashburn (ASH-12)",
    slaImpact: "4-hr emergency SLA — 18 min remaining",
    rootCause: "Internal module fault on Eaton 9395 Module B. Likely IGBT or capacitor bank failure based on alarm code pattern.",
    technicianRec: "Marcus Chen — NETA III, UPS certified, 14 min ETA",
    toolsParts: ["Fluke thermal imager", "Eaton diagnostic kit", "Spare module EAT-9395-MB (warehouse)"],
    customerResponse: "We have received your UPS Module B fault alert and classified this as a critical electrical event. Marcus Chen, our UPS specialist, is en route with an ETA of 14 minutes. Current load is at 78% with N-1 redundancy maintained. We will provide a status update within 30 minutes of arrival.",
    confidence: 94,
  },
  tri2: {
    classification: "CRAH / Cooling Deviation",
    severity: "high",
    trade: "Mechanical — HVAC",
    site: "Digital Realty PHX-2 (PHX-2)",
    slaImpact: "2-hr cooling SLA — 45 min remaining",
    rootCause: "CRAH-3 supply air deviation likely caused by fouled filters, VFD irregularity, or refrigerant charge issue. Hot aisle cascade risk if not addressed within 90 min.",
    technicianRec: "Sarah Okonkwo — on site, CRAH certified",
    toolsParts: ["Filter set DSE-250", "Refrigerant gauges", "VFD diagnostic tool"],
    customerResponse: "Thank you for reporting the CRAH-3 temperature deviation in Pod C. Sarah Okonkwo is on site and actively diagnosing. We are prioritizing restoration of supply air setpoint and will advise on root cause within the hour.",
    confidence: 89,
  },
  tri3: {
    classification: "Generator / ATS Malfunction",
    severity: "medium",
    trade: "Electrical — Generator/ATS",
    site: "CoreSite LA-1 (LA-1)",
    slaImpact: "Next business day — non-emergency",
    rootCause: "Failed simulated transfer during weekly exercise. Probable ATS contactor wear or control relay timing issue. Generator engine likely functional.",
    technicianRec: "Tom Bradley — Generator/ATS certified, available 7 AM",
    toolsParts: ["ATS test kit", "Contactor inspection tools", "Potential CO: ATS contactor assembly"],
    customerResponse: "We understand the generator exercise completed but the automatic transfer did not simulate correctly. Tom Bradley, our generator specialist, is scheduled for first call tomorrow at 7 AM to inspect the ATS and determine root cause before your next exercise cycle.",
    confidence: 86,
  },
  tri4: {
    classification: "Scheduled Inspection",
    severity: "low",
    trade: "Electrical — Switchgear",
    site: "CyrusOne DFW-4 (DFW-4)",
    slaImpact: "Contractual — due within Q2 window",
    rootCause: "N/A — scheduled preventive inspection per contract SOW 4.2",
    technicianRec: "Elena Vasquez — switchgear certified, available June 24",
    toolsParts: ["FLIR T1020 camera", "Arc flash PPE", "MOP-E-0142"],
    customerResponse: "Your quarterly switchgear infrared scan request for June 24 has been confirmed. Elena Vasquez will lead the inspection per MOP-E-0142. We will coordinate site access with Lisa Park 48 hours prior.",
    confidence: 97,
  },
};

// Procedures data
export const procedureSites = sites.map((s) => ({ id: s.id, name: s.name, code: s.code }));
export const procedureAssets = [
  { id: "a1", name: "Eaton 9395 UPS — Module B", site: "ASH-12", type: "UPS" },
  { id: "a2", name: "Liebert DSE 250 CRAH-3", site: "PHX-2", type: "CRAH" },
  { id: "a3", name: "Caterpillar 3516C Gen Set", site: "LA-1", type: "Generator" },
  { id: "a4", name: "Trane CVHE Chiller-2", site: "RIC-3", type: "Chiller" },
  { id: "a5", name: "Main Switchgear Lineup A", site: "DFW-4", type: "Switchgear" },
];
export const procedureTypes = ["MOP", "SOP", "EOP"] as const;
export const jobTypes = ["Module Replacement", "Preventive Maintenance", "Emergency Repair", "Inspection", "Commissioning"] as const;

export interface ProcedureStep {
  step: number;
  action: string;
  expectedResult: string;
  duration: string;
}

export interface GeneratedProcedure {
  objective: string;
  prerequisites: string[];
  safety: string[];
  steps: ProcedureStep[];
  rollback: string[];
  approvalRouting: string[];
  warnings: string[];
  riskFlags: string[];
  estimatedDuration: string;
}

export const sampleProcedure: GeneratedProcedure = {
  objective: "Safely isolate, remove, and replace failed Module B on Eaton 9395 UPS while maintaining N-1 redundancy and zero load interruption.",
  prerequisites: [
    "MOP-E-0891 approved by Senior Electrical Engineer",
    "Customer notification and maintenance window confirmed",
    "Spare module EAT-9395-MB staged on site",
    "Load verified at ≤80% with Module A carrying redundancy",
    "Eaton factory technical bulletin TB-9395-042 reviewed",
  ],
  safety: [
    "LOTO per site-specific EOP-E-001 — UPS room",
    "Arc flash PPE Category 3 minimum for module work",
    "Two-person rule for all energized proximity work",
    "Emergency stop locations verified and communicated",
    "Battery string voltage verified <50V DC before module access",
  ],
  steps: [
    { step: 1, action: "Verify load distribution — confirm Module A at ≤80% capacity", expectedResult: "Load report shows safe redundancy margin", duration: "10 min" },
    { step: 2, action: "Notify NOC and customer ops — begin maintenance window", expectedResult: "Acknowledgment from both parties logged", duration: "5 min" },
    { step: 3, action: "Apply LOTO to Module B input/output breakers per EOP-E-001", expectedResult: "Lock tags verified, zero energy confirmed", duration: "15 min" },
    { step: 4, action: "Run Eaton diagnostic — capture fault codes and event log", expectedResult: "Fault log exported and attached to work order", duration: "10 min" },
    { step: 5, action: "Transfer load fully to Module A — verify stable operation", expectedResult: "Module A carrying 100% load, no alarms", duration: "10 min" },
    { step: 6, action: "Remove failed Module B — inspect bus connections", expectedResult: "Module removed, bus bars clean, no damage", duration: "25 min" },
    { step: 7, action: "Install replacement module EAT-9395-MB — torque to spec", expectedResult: "Module seated, connections torqued per Eaton spec sheet", duration: "30 min" },
    { step: 8, action: "Energize and commission new module — run self-test", expectedResult: "Self-test pass, module synchronized with Module A", duration: "20 min" },
    { step: 9, action: "Restore N+1 redundancy — verify load sharing", expectedResult: "Both modules online, load balanced, zero alarms", duration: "15 min" },
    { step: 10, action: "Remove LOTO, update CMMS, notify customer of completion", expectedResult: "Work order closed, customer confirmation received", duration: "10 min" },
  ],
  rollback: [
    "If new module fails self-test: reinstall original module if repairable, or maintain N-1 on Module A and escalate to Eaton factory support",
    "If load exceeds 80% during transfer: abort module removal, maintain current state, request customer load shed",
    "If bus bar damage discovered: stop work, photo document, escalate to engineering for repair assessment",
  ],
  approvalRouting: [
    "Draft: Fuse AI (generated)",
    "Technical review: Lead Electrical Engineer — J. Patterson",
    "Safety review: Site EHS Manager",
    "Final approval: Operations Director — required before execution",
  ],
  warnings: [
    "Battery string age (4.2 years) — monitor voltage during module swap",
    "Peak load window begins in 6 hours — complete before 20:00 UTC",
  ],
  riskFlags: [
    "HIGH: Load at 78% — limited margin for transfer errors",
    "MEDIUM: Spare module firmware must match v4.2.1 — verify before install",
  ],
  estimatedDuration: "2.5 hours (150 min)",
};

// Field copilot
export const fieldNoteExample = "got to site around 2pm. CRAH 3 filters were completely clogged — replaced all 4 filters on unit 3. VFD was hunting because of the restriction. after filter swap ran unit up and supply temp dropped 5 degrees in about 20 min. hot aisle was 82 now reading 74. recommend quarterly filter change instead of semi-annual for this unit given desert dust. used 4x DSE-250-FLT filters from truck stock. total time 2.5 hrs including access and cleanup.";

export const fieldCopilotOutput = {
  customerSummary: "Our technician responded to the CRAH-3 supply air temperature deviation in Pod C. Root cause was identified as severely clogged air filters causing airflow restriction and VFD instability. All four filters were replaced, and supply air temperature normalized within 20 minutes (hot aisle reduced from 82°F to 74°F). We recommend increasing filter change frequency to quarterly given local environmental conditions.",
  technicalSummary: "CRAH-3 (Liebert DSE 250): Supply air deviation caused by fouled filters (4x DSE-250-FLT, >90% blocked). VFD hunting observed due to airflow restriction — resolved post filter replacement. Supply ΔT normalized to 5°F within 20 min of unit restart. Hot aisle: 82°F → 74°F. No refrigerant or mechanical faults identified.",
  followUp: "Update PM schedule: change CRAH-3 filter interval from semi-annual to quarterly. Add pre-filter inspection to monthly walkthrough. Monitor VFD RPM stability over next 72 hours.",
  invoiceNotes: "Labor: 2.5 hrs × HVAC rate. Parts: 4× DSE-250-FLT filters (truck stock). No OT premium. First-time fix — no return visit required.",
  maintenanceRecord: "Filter replacement logged. Next filter change due: September 2026. Asset health score updated: 78 → 91.",
};

// Planning
export const pmCalendarEvents = [
  { id: "pm1", date: "Jun 18", site: "ASH-12", task: "UPS battery impedance test", status: "overdue", tech: "Marcus Chen" },
  { id: "pm2", date: "Jun 19", site: "PHX-2", task: "CRAH filter inspection (all units)", status: "scheduled", tech: "Sarah Okonkwo" },
  { id: "pm3", date: "Jun 20", site: "DFW-4", task: "Switchgear IR scan", status: "scheduled", tech: "Elena Vasquez" },
  { id: "pm4", date: "Jun 21", site: "DEN-3", task: "Quarterly chiller PM", status: "scheduled", tech: "James Rivera" },
  { id: "pm5", date: "Jun 22", site: "LA-1", task: "Generator exercise + ATS test", status: "scheduled", tech: "Tom Bradley" },
  { id: "pm6", date: "Jun 23", site: "RIC-3", task: "Cooling tower water treatment", status: "overdue", tech: "James Rivera" },
  { id: "pm7", date: "Jun 24", site: "LV-7", task: "Fire suppression inspection", status: "scheduled", tech: "David Kim" },
];

export const assetRiskRanking = [
  { asset: "Trane CVHE Chiller-2", site: "RIC-3", score: 92, trend: "up", issue: "3 approach temp events in 90 days" },
  { asset: "Eaton 9395 UPS Module B", site: "ASH-12", score: 88, trend: "up", issue: "Active fault — cascade risk" },
  { asset: "Caterpillar 3516C ATS", site: "LA-1", score: 74, trend: "up", issue: "Failed transfer test" },
  { asset: "Liebert CRAH-3", site: "PHX-2", score: 61, trend: "down", issue: "Filter fouling pattern" },
  { asset: "Cooling Tower CT-1", site: "DEN-3", score: 58, trend: "stable", issue: "Water treatment overdue" },
];

export const planningRecommendations = [
  { id: "pl1", type: "move_earlier", title: "Move DEN-3 chiller PM up 5 days", reason: "Trending approach temps mirror RIC-3 pre-failure pattern", impact: "+Prevent potential $45K outage" },
  { id: "pl2", type: "bundle", title: "Combine DFW-4 + DEN-3 visits", reason: "Route overlap, shared tech certifications", impact: "Save 6.5 labor hours" },
  { id: "pl3", type: "escalate", title: "Assign NETA III tech to ASH-12 UPS", reason: "Critical fault requires highest certification", impact: "Reduce rework risk 60%" },
  { id: "pl4", type: "parts", title: "Stage UPS spare module at ASH-12", reason: "73% cascade probability within 48hr", impact: "Avoid emergency rental" },
  { id: "pl5", type: "repeat", title: "Flag RIC-3 chiller for root cause audit", reason: "3 repeat failures — tube cleaning insufficient", impact: "Break failure cycle" },
];

// Estimating
export const estimateInput = {
  siteNotes: "Customer requesting switchgear retrofit at DFW-4. Existing Square D I-Line panels (installed 2018) need upgrade to support new 800A feed. 14 panels in Lineup A. Limited shutdown window — max 4 hours per event. After-hours work likely required.",
  scopeRequest: "Replace 14 existing panel boards with new Square D I-Line HFR units. Include new CT/PT metering, arc flash labels, and coordination study update. Two shutdown events maximum.",
  historicalRef: "Job REF-2024-0892 — Similar switchgear retrofit at PHX-2, 12 panels, $41,800 actual vs $44,200 quoted (5.4% variance)",
};

export const estimateOutput = {
  scopeOfWork: [
    "Demolish and remove 14 existing Square D I-Line panel boards (Lineup A)",
    "Install 14 new Square D I-Line HFR panel boards with 800A bus rating",
    "Install new CT/PT metering on mains and critical feeders",
    "Update arc flash labels per IEEE 1584-2018 study",
    "Perform coordination study update and provide report",
    "Two planned shutdown events (max 4hr each), after-hours premium applies",
    "Final testing, energization, and customer walkthrough",
  ],
  bom: [
    { item: "Square D I-Line HFR Panel Board (800A)", qty: 14, unitCost: 4200, total: 58800 },
    { item: "CT/PT Metering Package", qty: 14, unitCost: 850, total: 11900 },
    { item: "Bus bar extensions and connectors", qty: 1, unitCost: 8400, total: 8400 },
    { item: "Arc flash labels (custom)", qty: 1, unitCost: 2200, total: 2200 },
    { item: "Misc hardware, conduit, wire", qty: 1, unitCost: 5600, total: 5600 },
  ],
  laborHours: { engineering: 24, installation: 112, testing: 16, projectMgmt: 20, total: 172 },
  subcontractorAssumptions: "Coordination study by licensed PE firm — $8,500 subcontract. Crane/rigging for panel delivery — $3,200.",
  riskFlags: [
    "Shutdown window constraint — 4hr max may require pre-fabrication off-site",
    "Existing bus tap configurations unknown — site survey recommended before final pricing",
    "After-hours premium adds 1.5× labor multiplier for 2 events",
  ],
  changeOrderTriggers: [
    "Asbestos abatement if discovered in existing panel backing",
    "Bus bar damage requiring repair beyond replacement scope",
    "Additional panels outside Lineup A requiring upgrade",
  ],
  priceRange: { low: 142000, mid: 158000, high: 174000 },
  projectedMargin: 38.2,
  similarJobs: [
    { ref: "REF-2024-0892", site: "PHX-2", quoted: 44200, actual: 41800, variance: -5.4 },
    { ref: "REF-2023-0441", site: "ASH-7", quoted: 62400, actual: 71200, variance: 14.1 },
    { ref: "REF-2024-1203", site: "DEN-3", quoted: 38500, actual: 36200, variance: -6.0 },
  ],
};

// Performance & business intelligence (single-company view)
export const companyProfile = {
  name: "VoltCritical Services",
  founded: 2008,
  sites: 34,
  techs: 89,
  revenue: 18.2,
  regions: [
    { name: "Northeast", sites: 14, techs: 38 },
    { name: "Southwest", sites: 12, techs: 31 },
    { name: "West", sites: 8, techs: 20 },
  ],
};

export const divisionBenchmarkMetrics = [
  { metric: "Emergency Response Time", unit: "min", electrical: 22, mechanical: 31, target: 25, higherIsBetter: false },
  { metric: "First-Time Fix Rate", unit: "%", electrical: 91, mechanical: 79, target: 85, higherIsBetter: true },
  { metric: "PM Compliance", unit: "%", electrical: 94, mechanical: 86, target: 90, higherIsBetter: true },
  { metric: "Documentation Completeness", unit: "%", electrical: 88, mechanical: 72, target: 90, higherIsBetter: true },
  { metric: "Quote-to-Actual Variance", unit: "%", electrical: 5.1, mechanical: 9.8, target: 6, higherIsBetter: false },
  { metric: "Gross Margin (Emergency)", unit: "%", electrical: 38, mechanical: 29, target: 34, higherIsBetter: true },
  { metric: "Gross Margin (PM)", unit: "%", electrical: 43, mechanical: 37, target: 40, higherIsBetter: true },
  { metric: "Technician Utilization", unit: "%", electrical: 86, mechanical: 78, target: 82, higherIsBetter: true },
  { metric: "Change Order Capture Rate", unit: "%", electrical: 71, mechanical: 54, target: 68, higherIsBetter: true },
];

export const performanceInsights = [
  {
    id: "pi1",
    title: "Mechanical documentation gap — 72% completeness on emergency jobs",
    detail: "Closeout packages incomplete on 28% of after-hours mechanical calls. Site Copilot could recover an estimated $340K annually through faster invoicing and fewer customer disputes.",
    category: "Documentation",
  },
  {
    id: "pi2",
    title: "Retrofit estimating variance running 9.8% on mechanical work",
    detail: "Labor under-scoped on chiller and CRAH retrofit jobs 62% of the time. Fuse quote review on Estimating would tighten variance toward the 6% target.",
    category: "Estimating",
  },
  {
    id: "pi3",
    title: "Electrical dispatch model outperforming — extend to mechanical",
    detail: "22 min avg emergency response in electrical vs 31 min mechanical. Zone-based dispatch and pre-staged parts in Northeast region could close the gap by an estimated 6 minutes.",
    category: "Dispatch",
  },
  {
    id: "pi4",
    title: "PM compliance 8 points behind target in mechanical",
    detail: "14 overdue PM events across Southwest region. Planning recommendations can bundle site visits and pre-position parts to recover compliance within 30 days.",
    category: "Planning",
  },
  {
    id: "pi5",
    title: "Change order capture — $420K annual opportunity",
    detail: "Mechanical division captures only 54% of eligible change orders vs 71% in electrical. AI detection on active tickets would surface scope expansions before closeout.",
    category: "Revenue",
  },
];

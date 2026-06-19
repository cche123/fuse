/** Demo tenant — the data center services company viewing this portal */
export const DEMO_COMPANY = {
  name: "VoltCritical Services",
  industry: "Data center electrical & mechanical services",
  sites: 34,
  techs: 89,
  activeContracts: 128,
  blendedMargin: 36.8,
};

export const DEMO_USER = {
  initials: "MT",
  shortName: "M. Torres",
  fullName: "Michael Torres",
  title: "President",
  company: DEMO_COMPANY.name,
  email: "m.torres@voltcritical.com",
  since: "2008",
  summary:
    "Leading VoltCritical's electrical and mechanical operations across 34 data center sites. Currently evaluating Fuse to unify dispatch, documentation, and estimating.",
  focus: [
    "Blended gross margin — target 38.5%",
    "Mechanical division documentation gap",
    "Northeast emergency response times",
  ],
  stats: [
    { label: "Active tickets", value: "47" },
    { label: "Margin (MTD)", value: "36.8%" },
    { label: "PM compliance", value: "91.4%" },
  ],
};

export const TAGLINE =
  "Operations platform for data center electrical & mechanical services";

export const TAGLINE_SHORT =
  "Transform how your team runs critical infrastructure operations";

export interface AppNotification {
  id: string;
  type: "critical" | "ai" | "customer" | "margin" | "alert";
  time: string;
  title: string;
  detail: string;
  read: boolean;
}

export const notifications: AppNotification[] = [
  {
    id: "n1",
    type: "critical",
    time: "2m ago",
    title: "SLA breach imminent — Equinix DC-7",
    detail: "TKT-4805 leak detection has 8 minutes to SLA. David Kim is on site.",
    read: false,
  },
  {
    id: "n2",
    type: "ai",
    time: "14m ago",
    title: "Fuse triaged UPS module fault",
    detail: "TKT-4821 classified critical. Marcus Chen dispatched — ETA 14 min to ASH-12.",
    read: false,
  },
  {
    id: "n3",
    type: "customer",
    time: "28m ago",
    title: "Digital Realty — emergency work order",
    detail: "CRAH-3 supply air deviation in Pod C. Customer requesting on-site response.",
    read: false,
  },
  {
    id: "n4",
    type: "margin",
    time: "1h ago",
    title: "Change order opportunity identified",
    detail: "Fuse flagged ATS contactor replacement at CoreSite LA-1 — est. $10,500.",
    read: true,
  },
  {
    id: "n5",
    type: "ai",
    time: "2h ago",
    title: "Quote draft ready for review",
    detail: "Switchgear retrofit at DFW-4 — $158K scope, 38.2% projected margin.",
    read: true,
  },
  {
    id: "n6",
    type: "alert",
    time: "3h ago",
    title: "CyrusOne DFW-4 — PM scheduled",
    detail: "Customer confirmed June 24 switchgear IR scan. Elena Vasquez assigned.",
    read: true,
  },
  {
    id: "n7",
    type: "ai",
    time: "4h ago",
    title: "Site Copilot closeout completed",
    detail: "Sarah Okonkwo closed TKT-4819 — customer summary and invoice notes generated.",
    read: true,
  },
];

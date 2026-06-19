import { DEMO_COMPANY } from "@/lib/brand";
import {
  aiRecommendations,
  changeOrderOpportunities,
  slaRiskAlerts,
  summaryMetrics,
  tickets,
} from "@/data/mock";
import { formatCurrency } from "@/lib/utils";

export const QUICK_PROMPTS = [
  "What's at SLA risk?",
  "Biggest margin opportunity?",
  "Which sites need attention?",
  "Summarize operations this week",
];

const pageContext: Record<string, string> = {
  "/": "Command Center — tickets, margin, and SLA exposure across all sites.",
  "/triage": "Triage — inbound issues from email, BMS alerts, and work orders.",
  "/procedures": "Procedures — MOP/SOP/EOP copilot for electrical and mechanical work.",
  "/field-copilot": "Site Copilot — technician closeout and documentation.",
  "/planning": "Planning — preventive maintenance scheduling and capacity.",
  "/estimating": "Estimating — quotes, scope, and margin analysis.",
  "/performance": "Performance — electrical vs mechanical division benchmarks.",
  "/settings": "Settings — organization profile and platform configuration.",
};

export function getPageContext(pathname: string): string {
  return pageContext[pathname] ?? "Fuse operations platform.";
}

export function getWelcomeMessage(pathname: string): string {
  return `I'm Fuse — your operations layer for ${DEMO_COMPANY.name}. Right now you're on ${getPageContext(pathname)} Ask me about tickets, margin, SLA risk, or change orders.`;
}

export function getFuseResponse(query: string): string {
  const q = query.toLowerCase().trim();

  if (!q) {
    return "Ask me about SLA risk, margin opportunities, active tickets, or site exposure.";
  }

  if (q.includes("sla") || q.includes("risk") || q.includes("breach")) {
    const lines = slaRiskAlerts.map(
      (a) => `• ${a.ticket} at ${a.site} — ${a.message} (${a.severity})`
    );
    return `**${slaRiskAlerts.length} tickets at SLA risk:**\n\n${lines.join("\n")}\n\nRecommend prioritizing ${slaRiskAlerts[0]?.ticket} — ${slaRiskAlerts[0]?.message.toLowerCase()}.`;
  }

  if (q.includes("margin") || q.includes("revenue") || q.includes("money") || q.includes("profit")) {
    const topCo = changeOrderOpportunities[0];
    const totalPipeline = changeOrderOpportunities.reduce((s, c) => s + c.estimate, 0);
    return `**Margin snapshot:**\n\n• MTD gross margin: ${formatCurrency(summaryMetrics.grossMargin.value)} (+${summaryMetrics.grossMargin.trend}% vs prior month)\n• Blended margin: ${DEMO_COMPANY.blendedMargin}% (target 38.5%)\n• Change order pipeline: ${formatCurrency(totalPipeline)} across ${changeOrderOpportunities.length} opportunities\n\nTop opportunity: **${topCo.ticket}** at ${topCo.site} — ${formatCurrency(topCo.estimate)} (${topCo.probability}% close probability). ${topCo.description}`;
  }

  if (q.includes("site") || q.includes("attention") || q.includes("high-risk") || q.includes("risk site")) {
    return `**${summaryMetrics.highRiskSites.value} high-risk sites** (${summaryMetrics.highRiskSites.trend}% vs prior month):\n\n${summaryMetrics.highRiskSites.trendLabel}\n\nThese sites have elevated ticket volume or SLA exposure. Ashburn DC-7 has an active leak detection event with 8 minutes to SLA breach.`;
  }

  if (q.includes("ticket") || q.includes("open") || q.includes("active") || q.includes("emergency")) {
    const critical = tickets.filter((t) => t.severity === "critical" || t.type === "emergency");
    return `**${summaryMetrics.activeTickets.value} active tickets** (+${summaryMetrics.activeTickets.trend}% vs prior month)\n\n${summaryMetrics.activeTickets.trendLabel}\n\nMost urgent: **${tickets[0].id}** — ${tickets[0].title} at ${tickets[0].siteCode}. ${tickets[0].technician ?? "Unassigned"}, ${tickets[0].slaMinutesRemaining}m to SLA.\n\n${critical.length} emergency/critical tickets requiring immediate attention.`;
  }

  if (q.includes("summar") || q.includes("week") || q.includes("brief") || q.includes("overview")) {
    const topRec = aiRecommendations[0];
    return `**Operations brief — ${DEMO_COMPANY.name}**\n\n• ${summaryMetrics.activeTickets.value} active tickets across ${DEMO_COMPANY.sites} sites\n• ${summaryMetrics.highRiskSites.value} high-risk sites flagged\n• Gross margin ${formatCurrency(summaryMetrics.grossMargin.value)} at ${DEMO_COMPANY.blendedMargin}% blended\n• PM compliance at ${summaryMetrics.pmCompliance.value}%\n• Documentation completeness ${summaryMetrics.docCompleteness.value}%\n\n**Top Fuse recommendation:** ${topRec.title} — ${topRec.impact}`;
  }

  if (q.includes("recommend") || q.includes("action") || q.includes("should") || q.includes("do")) {
    const recs = aiRecommendations.slice(0, 3);
    return `**Top 3 actions from Fuse:**\n\n${recs.map((r, i) => `${i + 1}. **${r.title}**\n   ${r.summary}\n   Impact: ${r.impact}`).join("\n\n")}`;
  }

  if (q.includes("pm") || q.includes("compliance") || q.includes("preventive")) {
    return `**PM compliance: ${summaryMetrics.pmCompliance.value}%** (+${summaryMetrics.pmCompliance.trend}% vs prior month)\n\n${summaryMetrics.pmCompliance.trendLabel}\n\nMechanical division closeouts are lagging on after-hours jobs — documentation at 72%. Recommend routing next PM batch through Site Copilot for automated closeout drafts.`;
  }

  if (q.includes("doc") || q.includes("closeout") || q.includes("documentation")) {
    return `**Documentation completeness: ${summaryMetrics.docCompleteness.value}%** (+${summaryMetrics.docCompleteness.trend}% vs prior month)\n\n${summaryMetrics.docCompleteness.trendLabel}\n\nSite Copilot can auto-generate customer summaries and invoice notes at closeout — estimated 14 hrs/week saved across the field team.`;
  }

  if (q.includes("response") || q.includes("dispatch") || q.includes("time")) {
    return `**Average response: ${summaryMetrics.avgResponseTime.value} minutes** (${summaryMetrics.avgResponseTime.trend}% vs prior month)\n\n${summaryMetrics.avgResponseTime.trendLabel}\n\nFuse dispatch routing saved an estimated 14 hours this week by matching technician certifications to asset type before dispatch.`;
  }

  if (q.includes("hello") || q.includes("hi") || q.includes("help")) {
    return `I can answer questions about:\n\n• SLA risk and urgent tickets\n• Margin and change order pipeline\n• High-risk sites\n• PM compliance and documentation\n• AI recommendations\n\nTry a quick prompt below, or ask in your own words.`;
  }

  return `I don't have live data on that specific query, but here's what's most relevant right now:\n\n• **${slaRiskAlerts.length} SLA risks** — ${slaRiskAlerts[0]?.ticket} at ${slaRiskAlerts[0]?.site}\n• **${formatCurrency(changeOrderOpportunities[0]?.estimate ?? 0)}** top change order at ${changeOrderOpportunities[0]?.site}\n• **${summaryMetrics.activeTickets.value} active tickets**, ${summaryMetrics.highRiskSites.value} high-risk sites\n\nTry asking about SLA risk, margin, or site exposure.`;
}

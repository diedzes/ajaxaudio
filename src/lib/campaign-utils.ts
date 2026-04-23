import { seasonBoundaries } from "@/constants/campaigns";
import type { Campaign, Category } from "@/types/campaign";

const DAY_MS = 1000 * 60 * 60 * 24;

export const seasonStartDate = new Date(`${seasonBoundaries.start}T00:00:00`);
export const seasonEndDate = new Date(`${seasonBoundaries.end}T23:59:59`);
export const seasonDurationDays =
  Math.floor((seasonEndDate.getTime() - seasonStartDate.getTime()) / DAY_MS) + 1;

export function formatDateRange(startDate: string, endDate: string): string {
  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);
  return `${start.toLocaleDateString("nl-NL", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })} t/m ${end.toLocaleDateString("nl-NL", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })}`;
}

export function computePosition(startDate: string, endDate: string) {
  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T23:59:59`);

  const clampedStart = Math.max(start.getTime(), seasonStartDate.getTime());
  const clampedEnd = Math.min(end.getTime(), seasonEndDate.getTime());

  const offsetDays = Math.floor((clampedStart - seasonStartDate.getTime()) / DAY_MS);
  const durationDays = Math.max(
    1,
    Math.floor((clampedEnd - clampedStart) / DAY_MS) + 1,
  );

  return {
    leftPercent: (offsetDays / seasonDurationDays) * 100,
    widthPercent: (durationDays / seasonDurationDays) * 100,
  };
}

export function buildMonthTicks() {
  const ticks: { label: string; leftPercent: number }[] = [];
  const cursor = new Date(seasonStartDate);
  cursor.setDate(1);

  while (cursor <= seasonEndDate) {
    const offsetDays = Math.floor((cursor.getTime() - seasonStartDate.getTime()) / DAY_MS);
    ticks.push({
      label: cursor.toLocaleDateString("nl-NL", { month: "short" }),
      leftPercent: Math.max(0, (offsetDays / seasonDurationDays) * 100),
    });
    cursor.setMonth(cursor.getMonth() + 1);
  }

  return ticks;
}

export function getTodayMarkerPercent(today = new Date()) {
  if (today < seasonStartDate || today > seasonEndDate) {
    return null;
  }
  const offsetDays = Math.floor((today.getTime() - seasonStartDate.getTime()) / DAY_MS);
  return (offsetDays / seasonDurationDays) * 100;
}

export function getCampaignStats(campaigns: Campaign[]) {
  const activeCampaigns = campaigns.filter((campaign) => campaign.status === "active").length;
  const upcomingCampaigns = campaigns.filter((campaign) => campaign.status === "planned").length;
  const inProductionCampaigns = campaigns.filter(
    (campaign) => campaign.status === "in_production",
  ).length;

  return { activeCampaigns, upcomingCampaigns, inProductionCampaigns };
}

export function matchesFilters(
  campaign: Campaign,
  categoryFilter: Category | "all",
  channelFilter: "all" | Campaign["channels"][number],
) {
  const categoryMatch = categoryFilter === "all" || campaign.category === categoryFilter;
  const channelMatch = channelFilter === "all" || campaign.channels.includes(channelFilter);
  return categoryMatch && channelMatch;
}
